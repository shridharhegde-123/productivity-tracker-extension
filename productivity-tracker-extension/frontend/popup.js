// frontend/popup.js

document.addEventListener('DOMContentLoaded', function() {
    chrome.storage.local.get(['siteTimes'], function(result) {
        const list = document.getElementById('site-list');
        const data = result.siteTimes || {};
        list.innerHTML = '';
        Object.entries(data).forEach(([domain, seconds]) => {
            const li = document.createElement('li');
            li.textContent = `${domain}: ${Math.round(seconds/60)} min`;
            list.appendChild(li);
        });
    });
});
