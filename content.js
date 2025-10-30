// ============================================
// FILE 3: content.js
// ============================================
(function() {
  let detectedVideos = [];
  
  // Scan video elements di halaman
  function scanVideoElements() {
    const videos = [];
    
    // Deteksi <video> tags
    document.querySelectorAll('video').forEach((video, index) => {
      const sources = [];
      
      // Video src
      if (video.src) {
        sources.push(video.src);
      }
      
      // Current src
      if (video.currentSrc && video.currentSrc !== video.src) {
        sources.push(video.currentSrc);
      }
      
      // Source tags
      video.querySelectorAll('source').forEach(source => {
        if (source.src) {
          sources.push(source.src);
        }
      });
      
      // Kirim setiap source
      sources.forEach(src => {
        if (src && !src.startsWith('blob:')) {
          videos.push({
            url: src,
            filename: `video_${index + 1}.mp4`,
            type: 'Video Element',
            element: 'video'
          });
        }
      });
    });
    
    // Deteksi <iframe> untuk embed videos
    document.querySelectorAll('iframe').forEach(iframe => {
      const src = iframe.src;
      if (src && (src.includes('youtube.com') || src.includes('vimeo.com') || src.includes('dailymotion.com'))) {
        videos.push({
          url: src,
          filename: 'embedded_video.html',
          type: 'Embedded Video',
          element: 'iframe'
        });
      }
    });
    
    return videos;
  }
  
  // Monitor perubahan DOM
  const observer = new MutationObserver(() => {
    const newVideos = scanVideoElements();
    if (newVideos.length > 0) {
      chrome.runtime.sendMessage({
        action: 'videosDetectedInDOM',
        videos: newVideos
      });
    }
  });
  
  // Mulai observasi
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  // Scan awal
  setTimeout(() => {
    const videos = scanVideoElements();
    if (videos.length > 0) {
      chrome.runtime.sendMessage({
        action: 'videosDetectedInDOM',
        videos: videos
      });
    }
  }, 2000);
  
  // Intercept fetch requests
  const originalFetch = window.fetch;
  window.fetch = function(...args) {
    const url = args[0];
    if (typeof url === 'string' && /\.(mp4|webm|m3u8|mpd)/i.test(url)) {
      chrome.runtime.sendMessage({
        action: 'videoFetchDetected',
        url: url
      });
    }
    return originalFetch.apply(this, args);
  };
  
})();

