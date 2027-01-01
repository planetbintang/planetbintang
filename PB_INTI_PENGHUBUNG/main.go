package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

const apiRoot = "https://api.github.com"

type Repo struct {
	ID int64 `json:"id"`
	FullName string `json:"full_name"`
	Name string `json:"name"`
	Private bool `json:"private"`
	Archived bool `json:"archived"`
	DefaultBranch string `json:"default_branch"`
	HTMLURL string `json:"html_url"`
	PushedAt string `json:"pushed_at"`
}

type TreeItem struct {
	Path string `json:"path"`
	Mode string `json:"mode"`
	Type string `json:"type"`
	SHA string `json:"sha"`
	Size int64 `json:"size,omitempty"`
}

type TreeResponse struct {
	SHA string `json:"sha"`
	Truncated bool `json:"truncated"`
	Tree []TreeItem `json:"tree"`
}

type CatalogRepo struct {
	Repo
	TreeSHA string `json:"tree_sha"`
	Truncated bool `json:"tree_truncated"`
	Items []TreeItem `json:"items"`
	Error string `json:"error,omitempty"`
}

type Catalog struct {
	System string `json:"sistem"`
	Owner string `json:"pemilik"`
	GeneratedAt time.Time `json:"dibuat_pada"`
	RepositoryCount int `json:"jumlah_repositori"`
	Repositories []CatalogRepo `json:"repositori"`
}

type Agent struct {
	token string
	owner string
	client *http.Client
	output string
}

func env(key, fallback string) string {
	value := strings.TrimSpace(os.Getenv(key))
	if value == "" { return fallback }
	return value
}

func NewAgent() (*Agent, error) {
	token := strings.TrimSpace(os.Getenv("PB_GITHUB_TOKEN"))
	if token == "" { return nil, errors.New("PB_GITHUB_TOKEN belum diatur") }
	owner := env("PB_GITHUB_OWNER", "planetbintang")
	output := env("PB_CATALOG_PATH", "data/katalog_repositori.json")
	return &Agent{token: token, owner: owner, output: output,
		client: &http.Client{Timeout: 45 * time.Second}}, nil
}

func (a *Agent) request(ctx context.Context, endpoint string, target any) error {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, apiRoot+endpoint, nil)
	if err != nil { return err }
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("Authorization", "Bearer "+a.token)
	req.Header.Set("X-GitHub-Api-Version", "2022-11-28")
	resp, err := a.client.Do(req)
	if err != nil { return err }
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode > 299 {
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 4096))
		return fmt.Errorf("GitHub API %s: %s", resp.Status, strings.TrimSpace(string(body)))
	}
	return json.NewDecoder(resp.Body).Decode(target)
}

func (a *Agent) repositories(ctx context.Context) ([]Repo, error) {
	var all []Repo
	for page := 1; page <= 100; page++ {
		var batch []Repo
		endpoint := "/user/repos?visibility=all&affiliation=owner%2Ccollaborator%2Corganization_member&per_page=100&page=" + strconv.Itoa(page)
		if err := a.request(ctx, endpoint, &batch); err != nil { return all, err }
		all = append(all, batch...)
		if len(batch) < 100 { break }
	}
	filtered := make([]Repo, 0, len(all))
	seen := map[string]bool{}
	for _, repo := range all {
		if repo.ID == 0 || seen[repo.FullName] { continue }
		if !strings.EqualFold(strings.SplitN(repo.FullName, "/", 2)[0], a.owner) { continue }
		seen[repo.FullName] = true
		filtered = append(filtered, repo)
	}
	return filtered, nil
}

func (a *Agent) tree(ctx context.Context, repo Repo) (TreeResponse, error) {
	var result TreeResponse
	branch := url.PathEscape(repo.DefaultBranch)
	path := "/repos/" + url.PathEscape(a.owner) + "/" + url.PathEscape(repo.Name) + "/git/trees/" + branch + "?recursive=1"
	err := a.request(ctx, path, &result)
	return result, err
}

func (a *Agent) Sync(ctx context.Context) (Catalog, error) {
	repos, err := a.repositories(ctx)
	if err != nil { return Catalog{}, err }
	catalog := Catalog{System: "PB_INTI_PENGHUBUNG √", Owner: a.owner,
		GeneratedAt: time.Now().UTC(), RepositoryCount: len(repos)}
	for _, repo := range repos {
		entry := CatalogRepo{Repo: repo}
		tree, treeErr := a.tree(ctx, repo)
		if treeErr != nil {
			entry.Error = treeErr.Error()
		} else {
			entry.TreeSHA = tree.SHA
			entry.Truncated = tree.Truncated
			entry.Items = tree.Tree
		}
		catalog.Repositories = append(catalog.Repositories, entry)
	}
	if err := saveJSON(a.output, catalog); err != nil { return catalog, err }
	return catalog, nil
}

func saveJSON(path string, value any) error {
	if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil { return err }
	data, err := json.MarshalIndent(value, "", "  ")
	if err != nil { return err }
	temp := path + ".sementara"
	if err := os.WriteFile(temp, append(data, '\n'), 0600); err != nil { return err }
	return os.Rename(temp, path)
}

func (a *Agent) handler(adminKey string) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet { http.Error(w, "Metode tidak diizinkan", 405); return }
		w.Header().Set("Content-Type", "application/json")
		io.WriteString(w, "{\"sistem\":\"PB_INTI_PENGHUBUNG √\",\"status\":\"aktif\",\"mode\":\"baca_saja\"}\n")
	})
	mux.HandleFunc("/katalog", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet { http.Error(w, "Metode tidak diizinkan", 405); return }
		http.ServeFile(w, r, a.output)
	})
	mux.HandleFunc("/sinkronkan", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost { http.Error(w, "Gunakan POST", 405); return }
		if adminKey == "" || r.Header.Get("Authorization") != "Bearer "+adminKey {
			http.Error(w, "Akses ditolak", 401); return
		}
		ctx, cancel := context.WithTimeout(r.Context(), 20*time.Minute)
		defer cancel()
		catalog, err := a.Sync(ctx)
		if err != nil { http.Error(w, err.Error(), 502); return }
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(catalog)
	})
	return mux
}

func main() {
	agent, err := NewAgent()
	if err != nil { log.Fatal(err) }
	if len(os.Args) > 1 && os.Args[1] == "--sekali" {
		ctx, cancel := context.WithTimeout(context.Background(), 20*time.Minute)
		defer cancel()
		catalog, err := agent.Sync(ctx)
		if err != nil { log.Fatal(err) }
		log.Printf("Katalog selesai: %d repositori", catalog.RepositoryCount)
		return
	}
	adminKey := os.Getenv("PB_ADMIN_KEY")
	if adminKey == "" { log.Fatal("PB_ADMIN_KEY wajib diatur untuk mode server") }
	bind := env("PB_BIND", "127.0.0.1:8787")
	interval, _ := time.ParseDuration(env("PB_SYNC_INTERVAL", "30m"))
	if interval < time.Minute { interval = 30 * time.Minute }
	server := &http.Server{Addr: bind, Handler: agent.handler(adminKey),
		ReadHeaderTimeout: 10 * time.Second, ReadTimeout: 30 * time.Second,
		WriteTimeout: 25 * time.Minute, IdleTimeout: 60 * time.Second}
	go func() {
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		for range ticker.C {
			ctx, cancel := context.WithTimeout(context.Background(), 20*time.Minute)
			catalog, syncErr := agent.Sync(ctx)
			cancel()
			if syncErr != nil { log.Printf("Sinkronisasi gagal: %v", syncErr); continue }
			log.Printf("Sinkronisasi selesai: %d repositori", catalog.RepositoryCount)
		}
	}()
	log.Printf("PB_INTI_PENGHUBUNG aktif pada %s", bind)
	log.Fatal(server.ListenAndServe())
}
