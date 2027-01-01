#!/usr/bin/env python3
import os

base_url = "https://southeastapp.github.io"
root_dir = "/workspace"

# Buat direktori 0-9 dan file index.html untuk masing-masing
for i in range(10):
    dir_name = str(i)
    dir_path = os.path.join(root_dir, dir_name)
    
    # Buat direktori
    os.makedirs(dir_path, exist_ok=True)
    
    # Buat file index.html untuk setiap direktori
    html_content = f"""<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Index {i} - Southeast App</title>
    <style>
        body {{
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            text-align: center;
        }}
        .container {{
            background: rgba(255, 255, 255, 0.1);
            padding: 40px;
            border-radius: 15px;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }}
        h1 {{
            font-size: 3em;
            margin-bottom: 20px;
        }}
        p {{
            font-size: 1.2em;
            line-height: 1.6;
        }}
        a {{
            color: #ffd700;
            text-decoration: none;
            font-weight: bold;
        }}
        a:hover {{
            text-decoration: underline;
        }}
    </style>
</head>
<body>
    <div class="container">
        <h1>Domain Index: {i}</h1>
        <p>Selamat datang di indeks konfigurasi sistem <strong>{i}</strong>.</p>
        <p>Bagian dari sistem terpusat: <a href="{base_url}/lisensimediadigital">Lisensi Media Digital</a></p>
        <p>Kembali ke <a href="{base_url}/">Beranda Utama</a></p>
        <p style="margin-top: 30px; font-size: 0.9em; opacity: 0.8;">
            URL: <code>{base_url}/{i}</code>
        </p>
    </div>
</body>
</html>
"""
    
    with open(os.path.join(dir_path, "index.html"), "w", encoding="utf-8") as f:
        f.write(html_content)
    
    print(f"Direktori {dir_name} dibuat di {dir_path} dengan index.html")

print("\nSelesai! Struktur direktori 0-9 telah dibuat.")
print(f"Akses melalui: {base_url}/0 hingga {base_url}/9")
