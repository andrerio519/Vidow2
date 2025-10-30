// ============================================
// FILE 5: popup.js
// ============================================
let currentTabId = null;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTabId = tab.id;
  
  loadVideos();
  
  document.getElementById('scanBtn').addEventListener('click', scanVideos);
  document.getElementById('clearBtn').addEventListener('click', clearVideos);
});

// Load videos
async function loadVideos() {
  showLoading();
  
  chrome.runtime.sendMessage({
    action: 'getVideos',
    tabId: currentTabId
  }, (response) => {
    if (response && response.videos) {
      displayVideos(response.videos);
    }
  });
}

// Scan videos
function scanVideos() {
  document.getElementById('statusText').textContent = 'Memindai video...';
  setTimeout(() => {
    loadVideos();
  }, 1000);
}

// Clear videos
function clearVideos() {
  chrome.runtime.sendMessage({
    action: 'clearVideos',
    tabId: currentTabId
  }, () => {
    loadVideos();
  });
}

// Display videos
function displayVideos(videos) {
  const container = document.getElementById('videoContainer');
  const statusText = document.getElementById('statusText');
  
  if (videos.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <p>Tidak ada video terdeteksi</p>
        <p style="font-size: 11px; margin-top: 10px;">Coba refresh halaman atau putar video</p>
      </div>
    `;
    statusText.textContent = 'Tidak ada video ditemukan';
    return;
  }
  
  statusText.innerHTML = `Ditemukan <span class="badge">${videos.length}</span> video`;
  
  container.innerHTML = videos.map((video, index) => `
    <div class="video-item">
      <div class="video-info">
        <div class="video-title">${video.filename}</div>
        <div class="video-meta">
          <span>📹 ${video.type}</span>
          <span>💾 ${video.size}</span>
        </div>
        <div class="video-url" title="${video.url}">${video.url}</div>
      </div>
      <div class="video-actions">
        <button class="btn-download" data-index="${index}">
          ⬇️ Download
        </button>
      </div>
    </div>
  `).join('');
  
  // Add download listeners
  container.querySelectorAll('.btn-download').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      downloadVideo(videos[index]);
    });
  });
}

// Download video
function downloadVideo(video) {
  chrome.runtime.sendMessage({
    action: 'downloadVideo',
    video: video
  });
  
  // Show feedback
  document.getElementById('statusText').textContent = `Mengunduh ${video.filename}...`;
}

// Show loading
function showLoading() {
  const container = document.getElementById('videoContainer');
  container.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p style="color: #94a3b8;">Memuat video...</p>
    </div>
  `;
}