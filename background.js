// ============================================
// FILE 2: background.js
// ============================================
const videoUrls = new Map();
const videoFormats = /\.(mp4|webm|m3u8|mpd|avi|mov|flv|wmv|mkv|ts|m4v|3gp)(\?.*)?$/i;
const streamFormats = /\.(m3u8|mpd)(\?.*)?$/i;

// Monitor semua network requests
chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    const url = details.url;
    const tabId = details.tabId;
    
    // Filter video URLs
    if (videoFormats.test(url) && tabId >= 0) {
      // Ekstrak info video
      const urlObj = new URL(url);
      const filename = urlObj.pathname.split('/').pop() || 'video';
      const type = getVideoType(url);
      
      // Simpan video info
      if (!videoUrls.has(tabId)) {
        videoUrls.set(tabId, []);
      }
      
      const videos = videoUrls.get(tabId);
      const exists = videos.some(v => v.url === url);
      
      if (!exists) {
        videos.push({
          id: Date.now() + Math.random(),
          url: url,
          filename: filename,
          type: type,
          size: 'Unknown',
          timestamp: Date.now()
        });
        
        // Update badge
        updateBadge(tabId, videos.length);
      }
    }
  },
  { urls: ["<all_urls>"] },
  []
);

// Deteksi tipe video
function getVideoType(url) {
  if (url.includes('.m3u8')) return 'HLS Stream';
  if (url.includes('.mpd')) return 'DASH Stream';
  if (url.includes('.mp4')) return 'MP4';
  if (url.includes('.webm')) return 'WebM';
  if (url.includes('.mkv')) return 'MKV';
  if (url.includes('.avi')) return 'AVI';
  if (url.includes('.mov')) return 'MOV';
  if (url.includes('.flv')) return 'FLV';
  return 'Video';
}

// Update badge counter
function updateBadge(tabId, count) {
  if (count > 0) {
    chrome.action.setBadgeText({ text: count.toString(), tabId: tabId });
    chrome.action.setBadgeBackgroundColor({ color: '#2563eb', tabId: tabId });
  } else {
    chrome.action.setBadgeText({ text: '', tabId: tabId });
  }
}

// Listen untuk requests dari popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getVideos') {
    const tabId = request.tabId;
    const videos = videoUrls.get(tabId) || [];
    sendResponse({ videos: videos });
  }
  
  if (request.action === 'downloadVideo') {
    downloadVideo(request.video);
    sendResponse({ success: true });
  }
  
  if (request.action === 'clearVideos') {
    videoUrls.delete(request.tabId);
    updateBadge(request.tabId, 0);
    sendResponse({ success: true });
  }
  
  return true;
});

// Download video
function downloadVideo(video) {
  const filename = sanitizeFilename(video.filename);
  
  chrome.downloads.download({
    url: video.url,
    filename: filename,
    saveAs: true
  }, (downloadId) => {
    if (chrome.runtime.lastError) {
      console.error('Download error:', chrome.runtime.lastError);
    }
  });
}

// Sanitize filename
function sanitizeFilename(filename) {
  return filename.replace(/[^a-z0-9.-]/gi, '_');
}

// Clear data saat tab ditutup
chrome.tabs.onRemoved.addListener((tabId) => {
  videoUrls.delete(tabId);
});

