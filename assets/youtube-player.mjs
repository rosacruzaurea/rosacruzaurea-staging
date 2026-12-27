import {youtubeVideo, youtubeEmbed} from './youtube-url.mjs';
const viewer = document.querySelector('#youtube-viewer');
let opener;
if (viewer) {
  const slot = viewer.querySelector('[data-youtube-slot]');
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-youtube-play]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const video = youtubeVideo(link.href); if (!video) return;
    event.preventDefault(); opener = link;
    const title = link.dataset.videoTitle || link.textContent.trim();
    viewer.querySelector('[data-youtube-title]').textContent = title;
    const wrap = document.createElement('div'), frame = document.createElement('iframe'), fallback = document.createElement('a');
    wrap.className = 'yt-frame';
    frame.src = youtubeEmbed(video.id,video.start); frame.title = title;
    frame.dataset.youtubeFrame = ''; frame.dataset.videoId = video.id;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; frame.allowFullscreen = true;
    fallback.href = link.href; fallback.textContent = 'Se o player não estiver disponível, abrir no YouTube ↗'; fallback.className = 'yt-fallback';
    wrap.append(frame); slot.replaceChildren(wrap,fallback);
    viewer.hidden = false; viewer.focus({preventScroll:true}); viewer.scrollIntoView({block:'start'});
  });
  viewer.querySelector('[data-youtube-close]').addEventListener('click', () => {
    slot.replaceChildren(); viewer.hidden = true;
    if (opener?.isConnected && opener.getClientRects().length) opener.focus();
  });
}
