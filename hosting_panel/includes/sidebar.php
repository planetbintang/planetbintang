<!-- Sidebar Component -->
<nav id="sidebarMenu" class="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse">
    <div class="sidebar-sticky pt-3">
        <ul class="nav flex-column">
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'index.php' ? 'active' : '' ?>" href="index.php">
                    <i class="fas fa-tachometer-alt"></i> Dashboard
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'domains.php' ? 'active' : '' ?>" href="domains.php">
                    <i class="fas fa-globe"></i> Domains
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'subdomains.php' ? 'active' : '' ?>" href="subdomains.php">
                    <i class="fas fa-layer-group"></i> Subdomains
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'databases.php' ? 'active' : '' ?>" href="databases.php">
                    <i class="fas fa-database"></i> Databases
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'file_manager.php' ? 'active' : '' ?>" href="file_manager.php">
                    <i class="fas fa-folder"></i> File Manager
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'ftp_accounts.php' ? 'active' : '' ?>" href="ftp_accounts.php">
                    <i class="fas fa-key"></i> FTP Accounts
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'email_accounts.php' ? 'active' : '' ?>" href="email_accounts.php">
                    <i class="fas fa-envelope"></i> Email Accounts
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'ssl_certificates.php' ? 'active' : '' ?>" href="ssl_certificates.php">
                    <i class="fas fa-lock"></i> SSL Certificates
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'cron_jobs.php' ? 'active' : '' ?>" href="cron_jobs.php">
                    <i class="fas fa-clock"></i> Cron Jobs
                </a>
            </li>
        </ul>

        <h6 class="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted">
            <span>Account</span>
        </h6>
        <ul class="nav flex-column">
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'profile.php' ? 'active' : '' ?>" href="profile.php">
                    <i class="fas fa-user"></i> Profile
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link <?= basename($_SERVER['PHP_SELF']) == 'settings.php' ? 'active' : '' ?>" href="settings.php">
                    <i class="fas fa-cog"></i> Settings
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="logout.php">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </a>
            </li>
        </ul>
    </div>
</nav>
