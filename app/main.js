import { deals } from './data.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Finder`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Black Friday Deal Finder - Verified Price Intelligence';
    app.innerHTML = list(deals);
    
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const signalFilter = document.getElementById('signal-filter');
    const dealsList = app.querySelector('.deals-grid');

    const update = () => {
      dealsList.innerHTML = rows(deals, searchInput.value, categoryFilter.value, signalFilter.value);
    };

    searchInput.addEventListener('input', update);
    categoryFilter.addEventListener('change', update);
    signalFilter.addEventListener('change', update);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
