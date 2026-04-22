import { renderHero } from './pages/hero.js';
import { renderAbout } from './pages/about.js';
import { renderVault } from './pages/vault.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderInventory } from './pages/inventory.js';
import { renderAIChef } from './pages/aichef.js';
import { renderNutriLog } from './pages/nutrilog.js';
import { renderIntelligence } from './pages/intelligence.js';
import { renderLogin } from './pages/login.js';

class App {
    constructor() {
        this.mainContent = document.getElementById('main-content');
        this.sidebar = document.getElementById('sidebar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.currentRoute = '';
        
        // Mock State
        this.state = {
            isLoggedIn: false,
            inventory: [
                { id: 1, name: 'Quinoa', icon: 'ph-grain', quantity: 2, unit: 'kg', daysLeft: 120, status: 'good' },
                { id: 2, name: 'Spinach', icon: 'ph-leaf', quantity: 1, unit: 'bunch', daysLeft: 2, status: 'warning' },
                { id: 3, name: 'Salmon', icon: 'ph-fish-simple', quantity: 500, unit: 'g', daysLeft: 1, status: 'danger' },
                { id: 4, name: 'Almond Milk', icon: 'ph-drop', quantity: 1, unit: 'L', daysLeft: 5, status: 'good' }
            ],
            user: {
                name: 'Elena Thorne',
                goal: 'Peak Cognitive Alertness',
                nutritionScore: 'A-'
            }
        };

        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Setup navigation clicks
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                this.navLinks.forEach(l => l.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });

        // Trigger initial route
        if(!window.location.hash) {
            window.location.hash = '#login';
        } else {
            this.handleRoute();
        }
    }

    handleRoute() {
        const hash = window.location.hash || '#hero';
        this.currentRoute = hash.substring(1);
        
        // Route Guarding
        const publicRoutes = ['login'];
        if (!this.state.isLoggedIn && !publicRoutes.includes(this.currentRoute)) {
            window.location.hash = '#login';
            return;
        }

        // Toggle Sidebar
        if (!this.state.isLoggedIn) {
            this.sidebar.style.display = 'none';
        } else {
            this.sidebar.style.display = 'flex';
        }

        // Update Active Nav
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === hash) {
                link.classList.add('active');
            }
        });

        // Render Page
        this.mainContent.innerHTML = '';
        this.mainContent.style.opacity = '0';
        
        setTimeout(() => {
            switch(this.currentRoute) {
                case 'login': 
                    this.mainContent.innerHTML = renderLogin(); 
                    this.initLoginInteractions();
                    break;
                case 'hero': this.mainContent.innerHTML = renderHero(); break;
                case 'about': this.mainContent.innerHTML = renderAbout(); break;
                case 'vault': this.mainContent.innerHTML = renderVault(); break;
                case 'dashboard': 
                    this.mainContent.innerHTML = renderDashboard(this.state); 
                    this.initDashboardCharts();
                    break;
                case 'inventory': 
                    this.mainContent.innerHTML = renderInventory(this.state); 
                    this.initInventoryInteractions();
                    break;
                case 'aichef': 
                    this.mainContent.innerHTML = renderAIChef(this.state); 
                    this.initAIChefInteractions();
                    break;
                case 'nutrilog': 
                    this.mainContent.innerHTML = renderNutriLog(); 
                    this.initNutriLogCharts();
                    break;
                case 'intelligence': 
                    this.mainContent.innerHTML = renderIntelligence(); 
                    this.initIntelligenceCharts();
                    break;
                default: this.mainContent.innerHTML = renderHero();
            }
            
            // Fade in effect
            this.mainContent.style.transition = 'opacity 0.4s ease';
            this.mainContent.style.opacity = '1';
        }, 50);
    }

    // --- Interactions & Initializations ---
    
    initLoginInteractions() {
        const form = document.getElementById('login-form');
        const errorDiv = document.getElementById('login-error');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value.trim();
            
            errorDiv.style.display = 'none';
            
            if (!email || !password) {
                errorDiv.innerText = 'Email and Password are required.';
                errorDiv.style.display = 'block';
                return;
            }
            
            if (email === 'test@example.com' && password === 'password123') {
                this.state.isLoggedIn = true;
                window.location.hash = '#dashboard';
            } else {
                errorDiv.innerText = 'Invalid credentials. Try test@example.com / password123';
                errorDiv.style.display = 'block';
            }
        });
    }

    initDashboardCharts() {
        // Daily Nutrient Ring
        const ctx = document.getElementById('nutrientRing');
        if(ctx) {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Protein', 'Carbs', 'Fats'],
                    datasets: [{
                        data: [40, 35, 25],
                        backgroundColor: ['#4ADE80', '#FACC15', '#FB7185'],
                        borderWidth: 0,
                        hoverOffset: 4
                    }]
                },
                options: {
                    cutout: '75%',
                    plugins: { legend: { display: false } },
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }
    }

    initNutriLogCharts() {
        const createDonut = (id, color, percentage) => {
            const ctx = document.getElementById(id);
            if(ctx) {
                new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        datasets: [{
                            data: [percentage, 100 - percentage],
                            backgroundColor: [color, 'rgba(255,255,255,0.05)'],
                            borderWidth: 0,
                            borderRadius: 10
                        }]
                    },
                    options: { cutout: '80%', plugins: { tooltip: { enabled: false } } }
                });
            }
        };

        createDonut('chart-protein', '#4ADE80', 75);
        createDonut('chart-carbs', '#FACC15', 50);
        createDonut('chart-fats', '#FB7185', 32);
        
        // Weekly Trend line chart
        const ctxLine = document.getElementById('weightTrend');
        if(ctxLine) {
            new Chart(ctxLine, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Caloric Trend',
                        data: [2100, 1950, 2050, 1800, 2200, 2300, 1900],
                        borderColor: '#4ADE80',
                        backgroundColor: 'rgba(74, 222, 128, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: { display: false },
                        x: { grid: { color: 'rgba(255,255,255,0.05)' } }
                    },
                    plugins: { legend: { display: false } }
                }
            });
        }
    }

    initIntelligenceCharts() {
        const ctxBar = document.getElementById('weeklyBar');
        if(ctxBar) {
            new Chart(ctxBar, {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Consumption',
                        data: [80, 60, 75, 50, 90, 85, 40],
                        backgroundColor: '#4ADE80',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: { display: false },
                        x: { grid: { display: false } }
                    },
                    plugins: { legend: { display: false } }
                }
            });
        }
    }

    initInventoryInteractions() {
        const buttons = document.querySelectorAll('.inventory-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                const id = parseInt(e.currentTarget.dataset.id);
                
                const itemIndex = this.state.inventory.findIndex(i => i.id === id);
                if (itemIndex > -1) {
                    if (action === 'add') {
                        this.state.inventory[itemIndex].quantity++;
                    } else if (action === 'sub' && this.state.inventory[itemIndex].quantity > 0) {
                        this.state.inventory[itemIndex].quantity--;
                    }
                    
                    // Re-render
                    this.mainContent.innerHTML = renderInventory(this.state);
                    this.initInventoryInteractions();
                }
            });
        });

        // Add Item Logic
        const addBtn = document.getElementById('add-item-btn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                const nameInput = document.getElementById('new-item-name');
                const qtyInput = document.getElementById('new-item-qty');
                const errorDiv = document.getElementById('add-item-error');
                
                errorDiv.style.display = 'none';
                
                const name = nameInput.value.trim();
                const qty = parseInt(qtyInput.value);
                
                if (!name || isNaN(qty) || qty <= 0) {
                    errorDiv.style.display = 'block';
                    return;
                }
                
                const newItem = {
                    id: Date.now(),
                    name: name,
                    icon: 'ph-package',
                    quantity: qty,
                    unit: 'pcs',
                    daysLeft: 14, // default
                    status: 'good'
                };
                
                this.state.inventory.push(newItem);
                
                // Re-render
                this.mainContent.innerHTML = renderInventory(this.state);
                this.initInventoryInteractions();
            });
        }
    }

    initAIChefInteractions() {
        const btn = document.getElementById('generate-recipe-btn');
        const emptyState = document.getElementById('recipe-empty-state');
        const results = document.getElementById('recipe-results');
        
        if (btn) {
            btn.addEventListener('click', () => {
                // Hide both initially on click to simulate processing
                emptyState.style.display = 'none';
                results.style.display = 'none';
                
                // Add a small delay for "AI processing" effect
                btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Generating...';
                
                setTimeout(() => {
                    btn.innerHTML = '<i class="ph ph-magic-wand"></i> Generate Recipe';
                    
                    if (this.state.inventory.length === 0) {
                        emptyState.style.display = 'block';
                    } else {
                        results.style.display = 'flex';
                    }
                }, 800);
            });
        }
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
