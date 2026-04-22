export function renderLogin() {
    return `
        <div class="glass-card" style="max-width: 450px; margin: 10vh auto; padding: 3rem 2rem;">
            <div class="text-center mb-4">
                <i class="ph-fill ph-leaf text-mint" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">Welcome Back</h2>
                <p class="text-secondary">Sign in to your NutriPantry OS</p>
            </div>
            
            <div id="login-error" style="display: none; background: rgba(251, 113, 133, 0.1); color: var(--color-coral); border: 1px solid rgba(251, 113, 133, 0.2); padding: 0.8rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: center; font-size: 0.9rem;">
                Invalid credentials or empty fields.
            </div>

            <form id="login-form" onsubmit="event.preventDefault();">
                <div style="margin-bottom: 1.5rem;">
                    <label class="text-secondary" style="font-size: 0.9rem; margin-bottom: 0.5rem; display: block;">Email</label>
                    <div class="input-glass" style="display: flex; align-items: center; gap: 0.8rem; padding: 0.8rem 1rem;">
                        <i class="ph ph-envelope-simple text-secondary"></i>
                        <input type="email" id="login-email" placeholder="test@example.com" style="background: transparent; border: none; color: white; outline: none; width: 100%; font-family: 'Inter', sans-serif;">
                    </div>
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <label class="text-secondary" style="font-size: 0.9rem; margin-bottom: 0.5rem; display: block;">Password</label>
                    <div class="input-glass" style="display: flex; align-items: center; gap: 0.8rem; padding: 0.8rem 1rem;">
                        <i class="ph ph-lock-key text-secondary"></i>
                        <input type="password" id="login-password" placeholder="••••••••" style="background: transparent; border: none; color: white; outline: none; width: 100%; font-family: 'Inter', sans-serif;">
                    </div>
                </div>

                <button type="submit" id="login-btn" class="btn-primary w-100" style="padding: 1rem; font-size: 1.1rem; display: flex; justify-content: center; align-items: center; gap: 0.5rem;">
                    <i class="ph ph-sign-in"></i> Initialize Session
                </button>
            </form>
            
            <div class="text-center mt-4">
                <p class="text-secondary" style="font-size: 0.85rem;">Use <strong class="text-mint">test@example.com</strong> / <strong class="text-mint">password123</strong> to login.</p>
            </div>
        </div>
    `;
}
