document.addEventListener('DOMContentLoaded', function() {
    // Load header
    var headerEl = document.getElementById('header-placeholder');
    if (headerEl && window.headerHTML) {
        headerEl.innerHTML = window.headerHTML;
    }
    // Load sidebar
    var sidebarEl = document.getElementById('sidebar-placeholder');
    if (sidebarEl && window.sidebarHTML) {
        sidebarEl.innerHTML = window.sidebarHTML;
    }
    // Initialize sidebar after a short delay
    setTimeout(function() {
        initializeSidebar();
        document.dispatchEvent(new Event('sidebarLoaded'));
    }, 50);
    
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'false') {
        document.documentElement.classList.add('light-mode');
    }
    
    // Update icon on first load
    setTimeout(updateDarkModeIcon, 200);
});

// Function to initialize sidebar behavior
function initializeSidebar() {
    // Mapping of pages to their submenus
    const submenuMappings = {
        'customers.html': 'subscribers-submenu',
        'add_customer.html': 'subscribers-submenu',
        'monthly_payments_report.html': 'reports-submenu',
        'daily_payments_report.html': 'reports-submenu',
        'monthly_sales_report.html': 'reports-submenu',
        'daily_sales_report.html': 'reports-submenu',
        'monthly_dues_report.html': 'reports-submenu',
        'daily_dues_report.html': 'reports-submenu'
    };

    // Get current page
    const currentPage = window.location.pathname.split('/').pop();

    // If current page has a submenu, show it and highlight active submenu button
    if (submenuMappings[currentPage]) {
        const submenuId = submenuMappings[currentPage];
        const submenu = document.getElementById(submenuId);
        if (submenu) {
            submenu.classList.remove('hidden');
            // Find the active link and add active-submenu class
            const activeLink = submenu.querySelector(`a[href="${currentPage}"]`);
            if (activeLink) {
                activeLink.classList.add('active-submenu');
                activeLink.classList.add('active-link');
                activeLink.classList.add('sub-btn-pressed'); // Add pressed state
            }
        }
    }

    // Add click event listeners to all submenu buttons for pressed state management
    allSubmenus.forEach(submenuId => {
        const submenu = document.getElementById(submenuId);
        if (submenu) {
            const buttons = submenu.querySelectorAll('a.nav-btn-3d');
            buttons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove pressed state from all buttons in this submenu
                    buttons.forEach(btn => {
                        btn.classList.remove('sub-btn-pressed');
                    });
                    // Add pressed state to the clicked button
                    this.classList.add('sub-btn-pressed');
                });
            });
        }
    });
}

// List of all submenus for accordion functionality
const allSubmenus = [
    'subscribers-submenu',
    'reports-submenu'
];

// Toggle functions for submenus
function toggleSubscribersSubmenu() {
    toggleSubmenu('subscribers-submenu');
}

function toggleReportsSubmenu() {
    toggleSubmenu('reports-submenu');
}

// Helper function to toggle submenu visibility with accordion behavior
function toggleSubmenu(submenuId) {
    const submenu = document.getElementById(submenuId);
    if (submenu) {
        const isHidden = submenu.classList.contains('hidden');
        
        // Close all other submenus
        allSubmenus.forEach(id => {
            const menu = document.getElementById(id);
            if (menu && id !== submenuId) {
                menu.classList.add('hidden');
            }
        });
        
        // Toggle current submenu
        if (isHidden) {
            submenu.classList.remove('hidden');
        } else {
            submenu.classList.add('hidden');
        }
    }
}

// Dark Mode Toggle Function
function toggleDarkMode() {
    const html = document.documentElement;
    const isDarkMode = !html.classList.contains('light-mode');
    
    if (isDarkMode) {
        // Switch to light mode
        html.classList.add('light-mode');
        localStorage.setItem('darkMode', 'false');
    } else {
        // Switch to dark mode
        html.classList.remove('light-mode');
        localStorage.setItem('darkMode', 'true');
    }
    
    // Update icon immediately and after a small delay
    updateDarkModeIcon();
    setTimeout(updateDarkModeIcon, 50);
}

// Update Dark Mode Icon
function updateDarkModeIcon() {
    const darkIcon = document.querySelector('.dark-mode-icon');
    const lightIcon = document.querySelector('.light-mode-icon');
    const html = document.documentElement;
    
    if (html.classList.contains('light-mode')) {
        // In light mode - show dark mode icon (to switch back to dark)
        if (darkIcon) darkIcon.classList.remove('hidden');
        if (lightIcon) lightIcon.classList.add('hidden');
    } else {
        // In dark mode - show light mode icon (to switch to light)
        if (darkIcon) darkIcon.classList.add('hidden');
        if (lightIcon) lightIcon.classList.remove('hidden');
    }
}

// Logout function
function logout() {
    localStorage.removeItem('loggedIn');
    window.location.href = 'login.html';
}

// Mobile sidebar toggle
function toggleMobileSidebar() {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebarOverlay');
    if (sidebar) {
        var isOpen = sidebar.classList.toggle('mobile-sidebar-open');
        if (overlay) {
            overlay.classList.toggle('active', isOpen);
        }
    }
}

// Create sidebar overlay on load
document.addEventListener('DOMContentLoaded', function() {
    var overlay = document.createElement('div');
    overlay.id = 'sidebarOverlay';
    overlay.className = 'sidebar-overlay';
    overlay.onclick = function() {
        toggleMobileSidebar();
    };
    document.body.appendChild(overlay);
});
