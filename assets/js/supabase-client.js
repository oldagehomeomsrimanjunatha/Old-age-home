/**
 * Om Sri Manjunatha Old Age Home - Supabase Database Client
 * Configures connection to Supabase for dynamic Photo Gallery sync.
 */

const SUPABASE_URL = "https://zerqcfkhqepttaynolck.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_I_GbBHfv_gFQX_t3kBr51A_t11k7zIf";

let supabaseClient = null;

// Initialize Supabase Client
function initSupabase() {
  if (typeof supabase !== 'undefined' && supabase.createClient) {
    try {
      supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      window.supabaseClient = supabaseClient;
      console.log("✅ Supabase Gallery Client initialized successfully for Om Sri Manjunatha Old Age Home");
    } catch (err) {
      console.warn("⚠️ Error initializing Supabase client:", err);
    }
  } else {
    setTimeout(initSupabase, 400);
  }
}

// Auto-run initialization
initSupabase();

/**
 * Custom modern toast notification for UI feedback
 * @param {string} message 
 * @param {'success'|'info'|'warning'|'error'} type 
 */
function showNotification(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const bgClasses = {
    success: 'bg-emerald-600 text-white',
    info: 'bg-brandNavy text-white border border-brandGold',
    warning: 'bg-amber-600 text-white',
    error: 'bg-red-600 text-white'
  }[type] || 'bg-brandNavy text-white';

  const iconClass = {
    success: 'fa-solid fa-circle-check',
    info: 'fa-solid fa-circle-info',
    warning: 'fa-solid fa-triangle-exclamation',
    error: 'fa-solid fa-circle-xmark'
  }[type] || 'fa-solid fa-bell';

  toast.className = `${bgClasses} px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium transform transition-all duration-300 translate-y-[-10px] opacity-0 pointer-events-auto`;
  toast.innerHTML = `
    <i class="${iconClass} text-lg shrink-0"></i>
    <span class="flex-1 leading-snug">${message}</span>
  `;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-[-10px]', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-[-10px]');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

// Expose globally
window.showNotification = showNotification;
