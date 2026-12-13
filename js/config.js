/* DeepTrace - config.js
   Backend: Render free tier (servers sleep after about 15 minutes idle,
   so the first request after a quiet period can take several minutes).
   Local testing: open the page with ?backend=local added to the address.
*/
(function () {
  var params = new URLSearchParams(window.location.search);
  var RENDER_API_URL = 'https://deeptrace-api-jsjs.onrender.com';
  var LOCAL_API_URL  = 'http://127.0.0.1:8000';
  window.DEEPTRACE_CONFIG = {
    API_BASE_URL     : params.get('backend') === 'local' ? LOCAL_API_URL : RENDER_API_URL,
    TIMEOUT_MS       : 600000,    /* 10 min: a cold photo can take 3-6 min */
    VIDEO_MAX_WAIT_MS: 1800000,   /* 30 min: longest wait for one video job */
    POLL_MS          : 5000,
    VIT_WAKE_URL     : params.get('backend') === 'local' ? '' : 'https://deeptrace-vit.onrender.com'
  };
})();
