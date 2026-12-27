// Shared by the build and browser. No arbitrary origins or executable URLs.
export function youtubeVideo(value) {
  let u; try { u = new URL(value); } catch { return null; }
  if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
  let id;
  if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
  else if (['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(u.hostname)) {
    if (u.pathname === '/watch') id = u.searchParams.get('v');
    else id = /^\/(?:live|embed)\/([\w-]{11})\/?$/.exec(u.pathname)?.[1];
  }
  if (!/^[\w-]{11}$/.test(id || '')) return null;
  const time = u.searchParams.get('start') || u.searchParams.get('t') || '0';
  let start = 0;
  if (/^\d+s?$/.test(time)) start = Number(time.replace(/s$/, ''));
  else {
    const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(time);
    if (m) start = Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
  }
  if (!Number.isSafeInteger(start) || start < 0 || start > 604800) start = 0;
  return { id, start };
}

export function youtubeEmbed(id, start = 0, autoplay = false) {
  if (!/^[\w-]{11}$/.test(id) || !Number.isSafeInteger(start) || start < 0 || start > 604800) throw Error('Invalid YouTube player input');
  const u = new URL('https://www.youtube-nocookie.com/embed/' + id);
  u.search = new URLSearchParams({ playsinline: '1', rel: '0', start: String(start), autoplay: autoplay ? '1' : '0' });
  return u.href;
}
