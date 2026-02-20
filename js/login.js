document.addEventListener('DOMContentLoaded', () => {
    const loginToggle = document.getElementById('loginToggle');
    const loginDropdown = document.getElementById('loginDropdown');
    const loginRole = document.getElementById('loginRole');
    const loginForm = document.getElementById('loginForm');
    const tabs = document.querySelectorAll('.login-dropdown__tab');
    if (!loginToggle || !loginDropdown) return;

    // Toggle dropdown
    loginToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        loginToggle.classList.toggle('open');
        loginDropdown.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!loginDropdown.contains(e.target) && e.target !== loginToggle) {
            loginToggle.classList.remove('open');
            loginDropdown.classList.remove('open');
        }
    });

    // Tab switching
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            if (loginRole) loginRole.value = tab.dataset.role;
        });
    });

    // Login submit
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const role = loginRole ? loginRole.value : 'Client';
            // TODO: Replace with real authentication
            alert(`${role} dashboard coming soon!`);
        });
    }
});
