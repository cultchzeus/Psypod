import articlesHTML from './pages/articles.html?raw';
import toolsHTML from './pages/tools.html?raw';
import communityHTML from './pages/community.html?raw';

const routes = {
  '/': null, // Root handled by the interactive canvas scroll
  '/articles': articlesHTML,
  '/tools': toolsHTML,
  '/community': communityHTML,
};

export function initRouter() {
  const appContainer = document.getElementById('app');
  
  function navigateTo(url) {
    history.pushState(null, null, url);
    router();
  }
  
  function router() {
    const path = window.location.pathname;
    
    if (path === '/' || path === '/index.html') {
      // Hide inner pages, re-enable main scroll
      appContainer.classList.remove('active');
      document.body.style.overflow = 'auto'; 
    } else {
      // Show inner page template
      if (routes[path]) {
        appContainer.innerHTML = routes[path];
        appContainer.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scroll
        
        // Init page specific JS if needed (like Daily Wins)
        if(path === '/community') {
           initCommunityFeatures();
        }
      } else {
        // 404 Fallback
        appContainer.innerHTML = `
          <div class="page-container" style="color: white; text-align: center;">
            <a href="/" class="back-btn" data-link>← Back to Orbit</a>
            <h1 style="font-family: 'Outfit', sans-serif; font-size: 3rem; margin-top:2rem;">404 - Lost in Space</h1>
            <p style="color: #aaa; margin-top:1rem;">The sector you are looking for does not exist.</p>
          </div>
        `;
        appContainer.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
    
    // Reattach link listeners inside new content
    attachLinkListeners();
  }

  function attachLinkListeners() {
    document.querySelectorAll('[data-link]').forEach(link => {
      // Remove existing to prevent duplicates
      link.removeEventListener('click', linkClickhandler);
      link.addEventListener('click', linkClickhandler);
    });
  }
  
  function linkClickhandler(e) {
    e.preventDefault();
    navigateTo(e.currentTarget.getAttribute('href'));
  }

  // Handle browser back/forward buttons
  window.addEventListener('popstate', router);
  
  // Initial call
  attachLinkListeners();
  router(); // Check URL on initial load in case they land directly on /articles
}


// Community Feature Logic
function initCommunityFeatures() {
  const form = document.getElementById('daily-win-form');
  const winInput = document.getElementById('win-input');
  const visibilitySelect = document.getElementById('visibility-select');
  const listContainer = document.getElementById('community-wins-list');
  
  if(!form) return;
  
  // Load mocked initial data
  const wins = [
    { text: "Finished reading atomic habits today!", visibility: "shared", time: "2 hrs ago" },
    { text: "Organized my workspace for better focus.", visibility: "shared", time: "5 hrs ago" }
  ];
  
  function renderWins() {
    listContainer.innerHTML = '';
    wins.forEach(win => {
      if(win.visibility === 'shared' || win.visibility === 'private') { // In real app, we filter by user for private
         const div = document.createElement('div');
         div.className = `win-card ${win.visibility}`;
         div.innerHTML = `
            <div class="win-header">
              <span class="win-badge ${win.visibility}">${win.visibility.toUpperCase()}</span>
              <span class="win-time">${win.time}</span>
            </div>
            <p>${win.text}</p>
         `;
         listContainer.prepend(div);
      }
    });
  }
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(winInput.value.trim() !== '') {
      wins.push({
        text: winInput.value,
        visibility: visibilitySelect.value,
        time: "Just now"
      });
      winInput.value = '';
      renderWins();
    }
  });

  renderWins();
}
