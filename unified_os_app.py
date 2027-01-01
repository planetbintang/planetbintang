#!/usr/bin/env python3
"""
Unified OS Application
Menggabungkan seluruh fitur CustomOS menjadi satu aplikasi terintegrasi
Integrasi: Python + PHP + JavaScript + Web Server
"""

import os
import sys
import json
import time
import threading
import subprocess
from pathlib import Path
from http.server import HTTPServer, SimpleHTTPRequestHandler
from flask import Flask, render_template_string, request, jsonify, send_from_directory
import importlib.util
from datetime import datetime

# ============================================
# KONFIGURASI SISTEM
# ============================================
SYSTEM_CONFIG = {
    "name": "Unified OS Application",
    "version": "3.0.0",
    "build_date": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    "total_features": 0,
    "php_enabled": True,
    "web_server_port": 8080,
    "api_port": 5000,
    "root_path": "/workspace"
}

# ============================================
# KELAS FITUR
# ============================================
class Feature:
    """Kelas dasar untuk setiap fitur OS"""
    
    def __init__(self, name, category, description=""):
        self.name = name
        self.category = category
        self.description = description
        self.enabled = False
        self.php_handler = None
        self.python_module = None
        self.web_routes = []
        self.config = {}
        self.status = "inactive"
        
    def init(self):
        """Inisialisasi fitur"""
        self.enabled = True
        self.status = "active"
        return True
    
    def run(self):
        """Jalankan fitur"""
        if not self.enabled:
            raise RuntimeError(f"{self.name} is not enabled")
        return True
    
    def shutdown(self):
        """Matikan fitur"""
        self.enabled = False
        self.status = "inactive"
        return True
    
    def get_info(self):
        """Dapatkan informasi fitur"""
        return {
            'name': self.name,
            'category': self.category,
            'description': self.description,
            'enabled': self.enabled,
            'status': self.status,
            'has_php': self.php_handler is not None,
            'has_python': self.python_module is not None
        }

# ============================================
# SISTEM OPERASI UNIFIED
# ============================================
class UnifiedOS:
    """Sistem Operasi Terunifikasi dengan Semua Fitur"""
    
    def __init__(self):
        self.features = {}
        self.categories = {}
        self.web_app = Flask(__name__)
        self.http_server = None
        self.running = False
        self.start_time = None
        self.setup_web_routes()
        self.load_all_features()
        
    def setup_web_routes(self):
        """Setup semua route web server"""
        
        @self.web_app.route('/')
        def dashboard():
            return self.render_main_dashboard()
        
        @self.web_app.route('/os-interface')
        def os_interface():
            return self.render_os_interface()
        
        @self.web_app.route('/api/features')
        def api_features():
            features_list = [f.get_info() for f in self.features.values()]
            return jsonify({
                'features': features_list, 
                'total': len(features_list),
                'categories': list(self.categories.keys())
            })
        
        @self.web_app.route('/api/feature/<feature_name>/toggle', methods=['POST'])
        def toggle_feature(feature_name):
            if feature_name in self.features:
                feature = self.features[feature_name]
                if feature.enabled:
                    feature.shutdown()
                else:
                    feature.init()
                return jsonify({'status': 'success', 'enabled': feature.enabled})
            return jsonify({'status': 'error', 'message': 'Feature not found'}), 404
        
        @self.web_app.route('/api/feature/<feature_name>/info')
        def feature_info(feature_name):
            if feature_name in self.features:
                return jsonify(self.features[feature_name].get_info())
            return jsonify({'status': 'error', 'message': 'Feature not found'}), 404
        
        @self.web_app.route('/api/system/status')
        def system_status():
            active_count = sum(1 for f in self.features.values() if f.enabled)
            uptime = (datetime.now() - self.start_time).total_seconds() if self.start_time else 0
            return jsonify({
                'system': SYSTEM_CONFIG['name'],
                'version': SYSTEM_CONFIG['version'],
                'running': self.running,
                'uptime_seconds': uptime,
                'total_features': len(self.features),
                'active_features': active_count,
                'categories': len(self.categories),
                'timestamp': datetime.now().isoformat()
            })
        
        @self.web_app.route('/php/<path:filename>')
        def php_handler(filename):
            return self.execute_php_file(filename)
        
        @self.web_app.route('/feature/<feature_name>')
        def feature_page(feature_name):
            if feature_name in self.features:
                return self.render_feature_detail(feature_name)
            return 'Feature not found', 404
        
        @self.web_app.route('/category/<category_name>')
        def category_page(category_name):
            return self.render_category_page(category_name)
        
        @self.web_app.route('/static/<path:filename>')
        def static_files(filename):
            return send_from_directory('/workspace', filename)
        
        @self.web_app.route('/custom_os/<path:filename>')
        def custom_os_files(filename):
            return send_from_directory('/workspace/custom_os', filename)
    
    def execute_php_file(self, filename):
        """Eksekusi file PHP"""
        php_path = Path(f"/workspace/custom_os/php/{filename}")
        if not php_path.exists():
            return 'PHP file not found', 404
        
        try:
            result = subprocess.run(
                ['php', str(php_path)],
                capture_output=True,
                text=True,
                timeout=5
            )
            return result.stdout, 200, {'Content-Type': 'text/html'}
        except Exception as e:
            return f'PHP Error: {str(e)}', 500
    
    def load_all_features(self):
        """Load semua fitur dari folder features"""
        features_dir = Path("/workspace/custom_os/features")
        
        if not features_dir.exists():
            print(f"Features directory not found: {features_dir}")
            return
        
        for feature_folder in features_dir.iterdir():
            if feature_folder.is_dir():
                feature_name = feature_folder.name.replace('_', ' ')
                
                # Coba baca info dari file konfigurasi jika ada
                config_file = feature_folder / 'config.json'
                description = f"Feature module: {feature_name}"
                category = "System"
                
                if config_file.exists():
                    try:
                        with open(config_file) as f:
                            config = json.load(f)
                            description = config.get('description', description)
                            category = config.get('category', category)
                    except:
                        pass
                
                # Cek file PHP
                php_file = feature_folder / f"{feature_folder.name}.php"
                has_php = php_file.exists()
                
                # Cek file Python
                py_file = feature_folder / 'main.py'
                has_python = py_file.exists()
                
                # Buat objek fitur
                feature = Feature(feature_name, category, description)
                feature.php_handler = str(php_file) if has_php else None
                feature.python_module = str(py_file) if has_python else None
                
                # Auto-enable jika ada modul
                if has_php or has_python:
                    feature.init()
                
                self.features[feature_name] = feature
                
                # Group by category
                if category not in self.categories:
                    self.categories[category] = []
                self.categories[category].append(feature_name)
        
        SYSTEM_CONFIG['total_features'] = len(self.features)
        print(f"✓ Loaded {len(self.features)} features across {len(self.categories)} categories")
    
    def render_main_dashboard(self):
        """Render dashboard utama"""
        active_count = sum(1 for f in self.features.values() if f.enabled)
        uptime = (datetime.now() - self.start_time).total_seconds() if self.start_time else 0
        
        html = """
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Unified OS Application - Dashboard</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: #333;
        }
        .header {
            background: rgba(255,255,255,0.95);
            padding: 30px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .header h1 {
            color: #667eea;
            font-size: 2.5em;
            margin-bottom: 10px;
        }
        .header p { color: #666; }
        .container { max-width: 1400px; margin: 0 auto; padding: 30px; }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .stat-card {
            background: white;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: transform 0.3s ease;
        }
        .stat-card:hover { transform: translateY(-5px); }
        .stat-card h3 { color: #666; font-size: 0.9em; margin-bottom: 10px; }
        .stat-card .value { font-size: 2.5em; font-weight: bold; color: #667eea; }
        .stat-card .icon { float: right; font-size: 2em; opacity: 0.3; }
        .controls {
            background: white;
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 30px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .btn {
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 1em;
            margin-right: 10px;
            transition: all 0.3s ease;
        }
        .btn-primary { background: #667eea; color: white; }
        .btn-primary:hover { background: #5568d3; }
        .btn-success { background: #48bb78; color: white; }
        .btn-success:hover { background: #38a169; }
        .btn-info { background: #4299e1; color: white; }
        .btn-info:hover { background: #3182ce; }
        .categories-section {
            background: white;
            padding: 25px;
            border-radius: 12px;
            margin-bottom: 30px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .category-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 20px;
        }
        .category-tab {
            padding: 10px 20px;
            background: #edf2f7;
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .category-tab:hover, .category-tab.active {
            background: #667eea;
            color: white;
        }
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 15px;
        }
        .feature-card {
            background: #f7fafc;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #cbd5e0;
            transition: all 0.3s ease;
        }
        .feature-card:hover {
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transform: translateY(-2px);
        }
        .feature-card.enabled { border-left-color: #48bb78; }
        .feature-card.disabled { border-left-color: #f56565; }
        .feature-card h3 { color: #2d3748; margin-bottom: 10px; }
        .feature-card .category { 
            color: #667eea; 
            font-size: 0.85em; 
            margin-bottom: 10px;
        }
        .feature-card .status {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 0.85em;
            margin-bottom: 10px;
        }
        .status.active { background: #c6f6d5; color: #22543d; }
        .status.inactive { background: #fed7d7; color: #742a2a; }
        .feature-actions { margin-top: 15px; }
        .feature-actions button {
            padding: 8px 16px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.85em;
            margin-right: 8px;
        }
        .btn-toggle-on { background: #f56565; color: white; }
        .btn-toggle-off { background: #48bb78; color: white; }
        .btn-details { background: #4299e1; color: white; }
        footer {
            text-align: center;
            padding: 30px;
            color: white;
            margin-top: 50px;
        }
        .hidden { display: none; }
    </style>
</head>
<body>
    <div class="header">
        <h1><i class="fas fa-desktop"></i> Unified OS Application</h1>
        <p>Version {{ version }} | Build: {{ build_date }}</p>
    </div>
    
    <div class="container">
        <div class="stats-grid">
            <div class="stat-card">
                <i class="fas fa-microchip icon"></i>
                <h3>Total Features</h3>
                <div class="value">{{ total_features }}</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-check-circle icon"></i>
                <h3>Active Features</h3>
                <div class="value" style="color: #48bb78;">{{ active_features }}</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-folder icon"></i>
                <h3>Categories</h3>
                <div class="value" style="color: #ed8936;">{{ categories_count }}</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-clock icon"></i>
                <h3>Uptime</h3>
                <div class="value" style="font-size: 1.8em; color: #9f7aea;">{{ uptime }}</div>
            </div>
        </div>
        
        <div class="controls">
            <button class="btn btn-primary" onclick="enableAll()">
                <i class="fas fa-check-double"></i> Enable All
            </button>
            <button class="btn btn-success" onclick="location.href='/os-interface'">
                <i class="fas fa-window-maximize"></i> Open OS Interface
            </button>
            <button class="btn btn-info" onclick="refreshStatus()">
                <i class="fas fa-sync"></i> Refresh Status
            </button>
        </div>
        
        <div class="categories-section">
            <h2><i class="fas fa-tags"></i> Browse by Category</h2>
            <div class="category-tabs" id="category-tabs">
                <div class="category-tab active" data-category="all">All ({{ total_features }})</div>
                {% for category in categories %}
                <div class="category-tab" data-category="{{ category }}">{{ category }}</div>
                {% endfor %}
            </div>
            
            <h2><i class="fas fa-th-large"></i> All Features</h2>
            <div class="features-grid" id="features-grid">
                {% for feature in features %}
                <div class="feature-card {{ 'enabled' if feature.enabled else 'disabled' }}" 
                     data-category="{{ feature.category }}">
                    <h3>{{ feature.name }}</h3>
                    <div class="category"><i class="fas fa-tag"></i> {{ feature.category }}</div>
                    <div class="status {{ feature.status }}">{{ feature.status|upper }}</div>
                    <p style="color: #666; font-size: 0.9em;">{{ feature.description }}</p>
                    <div class="feature-actions">
                        {% if feature.enabled %}
                        <button class="btn-toggle-on" onclick="toggleFeature('{{ feature.name }}')">
                            <i class="fas fa-power-off"></i> Disable
                        </button>
                        {% else %}
                        <button class="btn-toggle-off" onclick="toggleFeature('{{ feature.name }}')">
                            <i class="fas fa-play"></i> Enable
                        </button>
                        {% endif %}
                        <button class="btn-details" onclick="viewDetails('{{ feature.name }}')">
                            <i class="fas fa-info-circle"></i> Details
                        </button>
                    </div>
                </div>
                {% endfor %}
            </div>
        </div>
    </div>
    
    <footer>
        <p>&copy; 2024 Unified OS Application. All rights reserved.</p>
        <p>Integrated Python + PHP + JavaScript Platform</p>
    </footer>
    
    <script>
        function toggleFeature(name) {
            fetch(`/api/feature/${name}/toggle`, { method: 'POST' })
                .then(response => response.json())
                .then(data => {
                    if (data.status === 'success') {
                        location.reload();
                    }
                });
        }
        
        function viewDetails(name) {
            window.open(`/feature/${name}`, '_blank');
        }
        
        function enableAll() {
            if (confirm('Enable all features?')) {
                fetch('/api/features')
                    .then(r => r.json())
                    .then(data => {
                        data.features.forEach(f => {
                            if (!f.enabled) {
                                fetch(`/api/feature/${f.name}/toggle`, { method: 'POST' });
                            }
                        });
                        setTimeout(() => location.reload(), 1000);
                    });
            }
        }
        
        function refreshStatus() {
            location.reload();
        }
        
        // Category filtering
        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                const category = this.dataset.category;
                document.querySelectorAll('.feature-card').forEach(card => {
                    if (category === 'all' || card.dataset.category === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    </script>
</body>
</html>
        """
        
        uptime_str = f"{uptime:.0f}s"
        if uptime > 60:
            uptime_str = f"{uptime/60:.1f}m"
        if uptime > 3600:
            uptime_str = f"{uptime/3600:.1f}h"
        
        return render_template_string(
            html,
            version=SYSTEM_CONFIG['version'],
            build_date=SYSTEM_CONFIG['build_date'],
            total_features=len(self.features),
            active_features=active_count,
            categories_count=len(self.categories),
            uptime=uptime_str,
            categories=list(self.categories.keys()),
            features=list(self.features.values())
        )
    
    def render_os_interface(self):
        """Render interface OS lengkap"""
        return send_from_directory('/workspace', 'customos_index.html')
    
    def render_feature_detail(self, feature_name):
        """Render halaman detail fitur"""
        feature = self.features[feature_name]
        
        html = f"""
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{feature_name} - Unified OS</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {{ font-family: 'Segoe UI', sans-serif; margin: 0; padding: 20px; background: #f7fafc; }}
        .container {{ max-width: 1200px; margin: 0 auto; }}
        .header {{ 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            color: white; 
            padding: 30px; 
            border-radius: 12px;
            margin-bottom: 20px;
        }}
        .content {{ background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }}
        .info-grid {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin: 20px 0; }}
        .info-item {{ padding: 15px; background: #f7fafc; border-radius: 8px; }}
        .status-badge {{ 
            display: inline-block; 
            padding: 8px 16px; 
            border-radius: 20px; 
            font-weight: bold;
        }}
        .status-active {{ background: #c6f6d5; color: #22543d; }}
        .status-inactive {{ background: #fed7d7; color: #742a2a; }}
        .btn {{ 
            padding: 12px 24px; 
            border: none; 
            border-radius: 8px; 
            cursor: pointer; 
            font-size: 1em;
            margin-right: 10px;
        }}
        .btn-primary {{ background: #667eea; color: white; }}
        .btn-success {{ background: #48bb78; color: white; }}
        .php-test, .python-test {{ 
            background: #2d3748; 
            color: #48bb78; 
            padding: 20px; 
            border-radius: 8px; 
            margin: 20px 0;
            font-family: monospace;
        }}
        iframe {{ width: 100%; height: 300px; border: 1px solid #cbd5e0; border-radius: 8px; }}
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1><i class="fas fa-cog"></i> {feature_name}</h1>
            <p>{feature.description}</p>
        </div>
        
        <div class="content">
            <h2>Feature Information</h2>
            <div class="info-grid">
                <div class="info-item">
                    <strong>Category:</strong><br>
                    <a href="/category/{feature.category}" style="color: #667eea;">{feature.category}</a>
                </div>
                <div class="info-item">
                    <strong>Status:</strong><br>
                    <span class="status-badge status-{feature.status}">{feature.status.upper()}</span>
                </div>
                <div class="info-item">
                    <strong>PHP Handler:</strong><br>
                    {'<i class="fas fa-check"></i> Available' if feature.php_handler else '<i class="fas fa-times"></i> Not available'}
                </div>
                <div class="info-item">
                    <strong>Python Module:</strong><br>
                    {'<i class="fas fa-check"></i> Available' if feature.python_module else '<i class="fas fa-times"></i> Not available'}
                </div>
            </div>
            
            <div class="actions">
                <button class="btn btn-primary" onclick="window.history.back()">
                    <i class="fas fa-arrow-left"></i> Back
                </button>
                <button class="btn btn-success" onclick="toggleFeature()">
                    <i class="fas fa-power-off"></i> {'Disable' if feature.enabled else 'Enable'}
                </button>
            </div>
            
            {f'''
            <div class="php-test">
                <h3><i class="fab fa-php"></i> PHP Handler Test</h3>
                <iframe src="/php/{feature_name.replace(' ', '_')}.php"></iframe>
            </div>
            ''' if feature.php_handler else ''}
        </div>
    </div>
    
    <script>
        function toggleFeature() {{
            fetch('/api/feature/{feature_name}/toggle', {{ method: 'POST' }})
                .then(response => response.json())
                .then(data => {{
                    if (data.status === 'success') {{
                        location.reload();
                    }}
                }});
        }}
    </script>
</body>
</html>
        """
        return html
    
    def render_category_page(self, category_name):
        """Render halaman kategori"""
        features_in_category = [f for f in self.features.values() if f.category == category_name]
        
        html_template = """
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>{{ category_name }} - Unified OS</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body { font-family: 'Segoe UI', sans-serif; margin: 0; padding: 20px; background: #f7fafc; }
        .container { max-width: 1200px; margin: 0 auto; }
        .header { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            color: white; 
            padding: 30px; 
            border-radius: 12px;
            margin-bottom: 20px;
        }
        .features-list { background: white; padding: 20px; border-radius: 12px; }
        .feature-item { 
            padding: 15px; 
            border-bottom: 1px solid #e2e8f0; 
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .feature-item:last-child { border-bottom: none; }
        .btn { padding: 8px 16px; border: none; border-radius: 6px; cursor: pointer; }
        .btn-primary { background: #667eea; color: white; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1><i class="fas fa-folder"></i> {{ category_name }}</h1>
            <p>{{ features_count }} features in this category</p>
        </div>
        
        <div class="features-list">
            {% for feature in features %}
            <div class="feature-item">
                <div>
                    <strong>{{ feature.name }}</strong>
                    <p style="color: #666; font-size: 0.9em;">{{ feature.description }}</p>
                </div>
                <button class="btn btn-primary" onclick="location.href='/feature/{{ feature.name }}'">
                    View Details
                </button>
            </div>
            {% endfor %}
        </div>
        
        <button class="btn btn-primary" onclick="window.history.back()" style="margin-top: 20px;">
            <i class="fas fa-arrow-left"></i> Back
        </button>
    </div>
</body>
</html>
        """
        
        return render_template_string(
            html_template,
            category_name=category_name,
            features=features_in_category,
            features_count=len(features_in_category)
        )
    
    def run(self, host='0.0.0.0', port=8080):
        """Jalankan server"""
        self.start_time = datetime.now()
        self.running = True
        
        print("=" * 60)
        print(f"🚀 {SYSTEM_CONFIG['name']}")
        print("=" * 60)
        print(f"Version: {SYSTEM_CONFIG['version']}")
        print(f"Build Date: {SYSTEM_CONFIG['build_date']}")
        print(f"Total Features: {len(self.features)}")
        print(f"Categories: {len(self.categories)}")
        print("-" * 60)
        print(f"🌐 Web Server: http://{host}:{port}")
        print(f"📊 Dashboard: http://{host}:{port}/")
        print(f"💻 OS Interface: http://{host}:{port}/os-interface")
        print(f"🔧 API Endpoint: http://{host}:{port}/api/")
        print("=" * 60)
        print("Press Ctrl+C to stop the server")
        print("=" * 60)
        
        try:
            self.web_app.run(host=host, port=port, debug=False, threaded=True)
        except KeyboardInterrupt:
            print("\n\nShutting down...")
            self.running = False
            for feature in self.features.values():
                feature.shutdown()
            print("✓ Server stopped")

# ============================================
# MAIN ENTRY POINT
# ============================================
if __name__ == '__main__':
    # Buat instance Unified OS
    unified_os = UnifiedOS()
    
    # Jalankan server
    unified_os.run(port=8080)
