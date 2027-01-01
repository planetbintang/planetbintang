-- SoutheastApp Sample Queries
-- Contoh Query untuk Sistem Dokumentasi

-- =====================================================
-- 1. QUERY PENGGUNA (USER QUERIES)
-- =====================================================

-- Mendapatkan semua pengguna aktif
SELECT id, email, username, full_name, country, role, created_at
FROM users
WHERE is_active = true
ORDER BY created_at DESC;

-- Mendapatkan pengguna berdasarkan negara
SELECT country, COUNT(*) as user_count
FROM users
WHERE is_active = true
GROUP BY country
ORDER BY user_count DESC;

-- Mendapatkan statistik pengguna per role
SELECT role, 
       COUNT(*) as total_users,
       COUNT(*) FILTER (WHERE is_verified = true) as verified_users,
       COUNT(*) FILTER (WHERE last_login_at IS NOT NULL) as logged_in_users
FROM users
GROUP BY role;

-- Mencari pengguna berdasarkan email atau username
SELECT id, email, username, full_name
FROM users
WHERE email ILIKE '%search%' OR username ILIKE '%search%';

-- =====================================================
-- 2. QUERY KONTEN (CONTENT QUERIES)
-- =====================================================

-- Mendapatkan semua konten yang sudah dipublikasikan
SELECT c.id, c.title, c.slug, c.excerpt, c.published_at,
       u.username as author_name, cat.name as category_name
FROM content c
JOIN users u ON c.author_id = u.id
LEFT JOIN categories cat ON c.category_id = cat.id
WHERE c.status = 'published'
ORDER BY c.published_at DESC
LIMIT 10;

-- Mendapatkan konten dengan jumlah view tertinggi
SELECT title, slug, view_count, published_at
FROM content
WHERE status = 'published'
ORDER BY view_count DESC
LIMIT 10;

-- Mendapatkan konten berdasarkan kategori dan tag
SELECT c.*
FROM content c
JOIN categories cat ON c.category_id = cat.id
WHERE cat.slug = 'teknologi'
  AND c.tags && ARRAY['digital']
  AND c.status = 'published'
ORDER BY c.published_at DESC;

-- Statistik konten per kategori
SELECT cat.name as category_name,
       COUNT(c.id) as total_content,
       COUNT(c.id) FILTER (WHERE c.status = 'published') as published_content,
       SUM(c.view_count) as total_views
FROM categories cat
LEFT JOIN content c ON cat.id = c.category_id
GROUP BY cat.name
ORDER BY total_content DESC;

-- =====================================================
-- 3. QUERY ANALITIK (ANALYTICS QUERIES)
-- =====================================================

-- Event analytics per hari (7 hari terakhir)
SELECT DATE(created_at) as event_date,
       event_type,
       COUNT(*) as event_count
FROM analytics_events
WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY DATE(created_at), event_type
ORDER BY event_date DESC, event_count DESC;

-- Pengguna paling aktif berdasarkan event
SELECT u.id, u.username, u.email,
       COUNT(ae.id) as total_events,
       COUNT(DISTINCT DATE(ae.created_at)) as active_days
FROM analytics_events ae
JOIN users u ON ae.user_id = u.id
WHERE ae.created_at >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY u.id, u.username, u.email
ORDER BY total_events DESC
LIMIT 20;

-- Page views per halaman
SELECT page_url,
       COUNT(*) as view_count,
       COUNT(DISTINCT user_id) as unique_visitors,
       COUNT(DISTINCT session_id) as sessions
FROM analytics_events
WHERE event_type = 'page_view'
  AND created_at >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY page_url
ORDER BY view_count DESC
LIMIT 20;

-- =====================================================
-- 4. QUERY NOTIFIKASI (NOTIFICATION QUERIES)
-- =====================================================

-- Notifikasi yang belum dibaca per pengguna
SELECT u.id, u.username, u.email,
       COUNT(n.id) as unread_count
FROM users u
JOIN notifications n ON u.id = n.user_id
WHERE n.is_read = false
GROUP BY u.id, u.username, u.email
HAVING COUNT(n.id) > 0
ORDER BY unread_count DESC;

-- Ringkasan notifikasi per tipe
SELECT type,
       COUNT(*) as total_notifications,
       COUNT(*) FILTER (WHERE is_read = false) as unread_count,
       ROUND(
           COUNT(*) FILTER (WHERE is_read = false) * 100.0 / COUNT(*),
           2
       ) as unread_percentage
FROM notifications
WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY type
ORDER BY total_notifications DESC;

-- =====================================================
-- 5. QUERY KOMENTAR (COMMENT QUERIES)
-- =====================================================

-- Komentar terbaru dengan info pengguna dan konten
SELECT c.body, c.created_at,
       u.username as commenter_name,
       cont.title as content_title
FROM comments c
JOIN users u ON c.user_id = u.id
JOIN content cont ON c.content_id = cont.id
WHERE c.is_approved = true
ORDER BY c.created_at DESC
LIMIT 20;

-- Statistik komentar per konten
SELECT cont.id, cont.title,
       COUNT(c.id) as total_comments,
       COUNT(c.id) FILTER (WHERE c.is_approved = true) as approved_comments
FROM content cont
LEFT JOIN comments c ON cont.id = c.content_id
GROUP BY cont.id, cont.title
HAVING COUNT(c.id) > 0
ORDER BY total_comments DESC;

-- =====================================================
-- 6. QUERY AUDIT LOG (AUDIT LOG QUERIES)
-- =====================================================

-- Audit log aktivitas pengguna (24 jam terakhir)
SELECT al.action, al.entity_type, al.entity_id,
       u.username as performed_by,
       al.ip_address, al.created_at
FROM audit_logs al
LEFT JOIN users u ON al.user_id = u.id
WHERE al.created_at >= CURRENT_TIMESTAMP - INTERVAL '24 hours'
ORDER BY al.created_at DESC;

-- Statistik aksi per pengguna
SELECT u.username,
       al.action,
       COUNT(*) as action_count
FROM audit_logs al
JOIN users u ON al.user_id = u.id
WHERE al.created_at >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY u.username, al.action
ORDER BY u.username, action_count DESC;

-- =====================================================
-- 7. QUERY API KEY (API KEY QUERIES)
-- =====================================================

-- API key aktif per pengguna
SELECT u.username, u.email,
       ak.name as api_key_name,
       ak.rate_limit,
       ak.expires_at,
       ak.last_used_at,
       ak.is_active
FROM api_keys ak
JOIN users u ON ak.user_id = u.id
WHERE ak.is_active = true
ORDER BY ak.created_at DESC;

-- API key yang akan segera kadaluarsa (7 hari ke depan)
SELECT u.username, ak.name, ak.expires_at,
       CASE 
           WHEN ak.expires_at <= CURRENT_TIMESTAMP THEN 'expired'
           WHEN ak.expires_at <= CURRENT_TIMESTAMP + INTERVAL '24 hours' THEN 'expiring_soon'
           ELSE 'active'
       END as status
FROM api_keys ak
JOIN users u ON ak.user_id = u.id
WHERE ak.is_active = true
  AND ak.expires_at <= CURRENT_TIMESTAMP + INTERVAL '7 days'
ORDER BY ak.expires_at ASC;

-- =====================================================
-- 8. QUERY DASHBOARD (DASHBOARD QUERIES)
-- =====================================================

-- Ringkasan statistik dashboard
SELECT 
    (SELECT COUNT(*) FROM users WHERE is_active = true) as total_active_users,
    (SELECT COUNT(*) FROM users WHERE last_login_at >= CURRENT_DATE) as users_logged_in_today,
    (SELECT COUNT(*) FROM content WHERE status = 'published') as published_content,
    (SELECT COUNT(*) FROM comments WHERE is_approved = true) as approved_comments,
    (SELECT COUNT(*) FROM analytics_events WHERE created_at >= CURRENT_DATE) as events_today;

-- Pertumbuhan pengguna per bulan (6 bulan terakhir)
SELECT 
    DATE_TRUNC('month', created_at) as month,
    COUNT(*) as new_users,
    COUNT(*) FILTER (WHERE is_verified = true) as verified_users
FROM users
WHERE created_at >= DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '6 months'
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month ASC;

-- Top konten minggu ini
SELECT c.title, c.slug, c.view_count,
       u.username as author_name,
       cat.name as category_name
FROM content c
JOIN users u ON c.author_id = u.id
LEFT JOIN categories cat ON c.category_id = cat.id
WHERE c.status = 'published'
  AND c.published_at >= CURRENT_DATE - INTERVAL '7 days'
ORDER BY c.view_count DESC
LIMIT 10;
