<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aplikasi Web PHP - Dashboard</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="hosting_panel/assets/css/admin.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        /* Custom Dashboard Layout */
        body.dashboard-layout {
            padding-top: 56px;
            background-color: #f5f6fa;
        }
        
        .dashboard-header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1030;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            box-shadow: 0 2px 4px rgba(0,0,0,.1);
        }
        
        .dashboard-sidebar {
            position: fixed;
            top: 56px;
            bottom: 0;
            left: 0;
            z-index: 100;
            padding: 48px 0 0;
            box-shadow: inset -1px 0 0 rgba(0, 0, 0, .1);
            background: linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%);
        }
        
        .dashboard-main {
            margin-left: 16.666667%;
            padding: 2rem;
        }
        
        .main-content-card {
            background: white;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
            padding: 2rem;
            margin-bottom: 1.5rem;
        }
        
        .marketplace-section-enhanced {
            background: white;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            padding: 30px;
            margin-bottom: 30px;
        }
        
        .stats-row {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .stat-card-custom {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1.5rem;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }
        
        .stat-card-custom:hover {
            transform: translateY(-5px);
        }
        
        .stat-card-custom.success {
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        }
        
        .stat-card-custom.warning {
            background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
            color: #333;
        }
        
        .stat-card-custom.info {
            background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
        }
        
        .nav-link-custom {
            color: #333;
            padding: 0.8rem 1rem;
            transition: all 0.3s ease;
            display: block;
            text-decoration: none;
        }
        
        .nav-link-custom:hover {
            background-color: #e9ecef;
            color: #667eea;
        }
        
        .nav-link-custom.active {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        
        .nav-link-custom i {
            margin-right: 10px;
            width: 20px;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .dashboard-sidebar {
                left: -100%;
                width: 250px;
                transition: left 0.3s ease;
            }
            
            .dashboard-sidebar.show {
                left: 0;
            }
            
            .dashboard-main {
                margin-left: 0;
            }
        }
    </style>
</head>
<body class="dashboard-layout">
    <!-- Header / Navbar -->
    <nav class="navbar navbar-dark dashboard-header">
        <div class="container-fluid">
            <a class="navbar-brand" href="index.php">
                <i class="fas fa-code"></i> Aplikasi Web
            </a>
            <button class="navbar-toggler d-md-none collapsed" type="button" id="sidebarToggle">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="navbar-nav ml-auto">
                <div class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle text-white" href="#" id="userDropdown" role="button" data-toggle="dropdown">
                        <i class="fas fa-user-circle"></i> Guest User
                    </a>
                    <div class="dropdown-menu dropdown-menu-right" aria-labelledby="userDropdown">
                        <a class="dropdown-item" href="#profile">
                            <i class="fas fa-user"></i> Profile
                        </a>
                        <a class="dropdown-item" href="#settings">
                            <i class="fas fa-cog"></i> Settings
                        </a>
                        <div class="dropdown-divider"></div>
                        <a class="dropdown-item" href="hosting_panel/login.php">
                            <i class="fas fa-sign-in-alt"></i> Login Panel
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </nav>
    
    <div class="container-fluid">
        <div class="row">
            <!-- Sidebar -->
            <nav id="sidebarMenu" class="col-md-3 col-lg-2 d-md-block dashboard-sidebar collapse">
                <div class="sidebar-sticky pt-3">
                    <ul class="nav flex-column">
                        <li class="nav-item">
                            <a class="nav-link-custom active" href="#dashboard">
                                <i class="fas fa-tachometer-alt"></i> Dashboard
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="#form-section">
                                <i class="fas fa-edit"></i> Form Input
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="#marketplace-section">
                                <i class="fas fa-store"></i> Marketplace
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="#display-section">
                                <i class="fas fa-database"></i> Data
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="hosting_panel/index.php">
                                <i class="fas fa-server"></i> Hosting Panel
                            </a>
                        </li>
                    </ul>
                    
                    <h6 class="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted">
                        <span>Quick Links</span>
                    </h6>
                    <ul class="nav flex-column">
                        <li class="nav-item">
                            <a class="nav-link-custom" href="hosting_panel/login.php">
                                <i class="fas fa-sign-in-alt"></i> Login
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="#help">
                                <i class="fas fa-question-circle"></i> Help
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
            
            <!-- Main Content -->
            <main class="col-md-9 ml-sm-auto dashboard-main">
                <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                    <h1 class="h2">Dashboard</h1>
                    <div class="btn-toolbar mb-2 mb-md-0">
                        <button type="button" class="btn btn-sm btn-outline-secondary" onclick="location.reload()">
                            <i class="fas fa-sync"></i> Refresh
                        </button>
                    </div>
                </div>
                
                <!-- Stats Cards -->
                <div class="stats-row">
                    <div class="stat-card-custom">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 class="mb-0">Form Entries</h6>
                                <h2 class="mb-0"><?php include 'fetch_data.php'; echo isset($data_count) ? $data_count : 0; ?></h2>
                            </div>
                            <i class="fas fa-edit fa-3x opacity-50"></i>
                        </div>
                    </div>
                    <div class="stat-card-custom success">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 class="mb-0">OS Available</h6>
                                <h2 class="mb-0">15+</h2>
                            </div>
                            <i class="fas fa-download fa-3x opacity-50"></i>
                        </div>
                    </div>
                    <div class="stat-card-custom warning">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 class="mb-0">Categories</h6>
                                <h2 class="mb-0">5</h2>
                            </div>
                            <i class="fas fa-folder fa-3x opacity-50"></i>
                        </div>
                    </div>
                    <div class="stat-card-custom info">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 class="mb-0">Status</h6>
                                <h2 class="mb-0">Active</h2>
                            </div>
                            <i class="fas fa-check-circle fa-3x opacity-50"></i>
                        </div>
                    </div>
                </div>

                <div class="main-content-card">
                    <?php
                    // Tampilkan pesan dari URL parameter
                    if (isset($_GET['msg']) && isset($_GET['type'])) {
                        $msg = htmlspecialchars($_GET['msg']);
                        $type = htmlspecialchars($_GET['type']);
                        echo "<div class='alert alert-$type'>$msg</div>";
                    }
                    
                    // Include marketplace configuration
                    include 'os_marketplace_config.php';
                    ?>
                </div>
            
            <section id="form-section" class="main-content-card">
                <h2><i class="fas fa-edit"></i> Form Input Data</h2>
                <form id="dataForm" action="process.php" method="POST">
                    <div class="form-group">
                        <label for="nama">Nama:</label>
                        <input type="text" id="nama" name="nama" required class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="email">Email:</label>
                        <input type="email" id="email" name="email" required class="form-control">
                    </div>
                    <button type="submit" name="submit" class="btn btn-primary"><i class="fas fa-paper-plane"></i> Kirim Data</button>
                </form>
            </section>

            <!-- OS Marketplace Section -->
            <section id="marketplace-section" class="marketplace-section-enhanced">
                <h2><i class="fas fa-store"></i> OS Download Marketplace</h2>
                <p class="marketplace-description">Download berbagai sistem operasi dari archive dan library resmi</p>
                
                <!-- Search Box -->
                <div class="marketplace-search">
                    <input type="text" id="osSearch" placeholder="Cari sistem operasi..." onkeyup="searchOS()" class="form-control">
                </div>
                
                <!-- Category Navigation -->
                <div class="marketplace-nav">
                    <?php
                    $categories = OSMarketplace::getCategories();
                    foreach ($categories as $cat) {
                        $details = OSMarketplace::getCategoryDetails($cat);
                        echo '<a href="#category-' . $cat . '" data-category="' . $cat . '">';
                        echo '<i class="fas ' . $details['icon'] . '"></i> ' . $details['name'];
                        echo '</a>';
                    }
                    ?>
                </div>
                
                <!-- Marketplace Content -->
                <?php displayMarketplace(); ?>
            </section>

            <section id="display-section" class="main-content-card">
                <h2><i class="fas fa-database"></i> Data Tersimpan</h2>
                <div id="data-output" class="table-responsive">
                    <!-- Data akan dimuat dari database via PHP -->
                    <?php include 'fetch_data.php'; ?>
                </div>
            </section>
            </main>
        </div>
    </div>

    <script src="script.js"></script>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/4.6.0/js/bootstrap.bundle.min.js"></script>
    <script>
    // Toggle sidebar on mobile
    document.getElementById('sidebarToggle').addEventListener('click', function() {
        document.getElementById('sidebarMenu').classList.toggle('show');
    });
    
    // Search functionality for OS marketplace
    function searchOS() {
        const input = document.getElementById('osSearch');
        const filter = input.value.toUpperCase();
        const items = document.querySelectorAll('.marketplace-item');
        
        items.forEach(item => {
            const text = item.textContent || item.innerText;
            if (text.toUpperCase().indexOf(filter) > -1) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    // Smooth scroll for category navigation
    document.querySelectorAll('.marketplace-nav a, .nav-link-custom').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Close sidebar on mobile after clicking
                    if (window.innerWidth <= 768) {
                        document.getElementById('sidebarMenu').classList.remove('show');
                    }
                }
            }
        });
    });
    
    // Add active class to current section in sidebar
    window.addEventListener('scroll', function() {
        const sections = ['dashboard', 'form-section', 'marketplace-section', 'display-section'];
        let current = '';
        
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                const sectionTop = element.offsetTop;
                const sectionHeight = element.clientHeight;
                if (pageYOffset >= sectionTop - 200) {
                    current = section;
                }
            }
        });
        
        document.querySelectorAll('.nav-link-custom').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    </script>
</body>
</html>
