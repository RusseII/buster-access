// SPDX-License-Identifier: GPL-3.0-only
// The browser runs this function in the top document after a toolbar click.
function focusChallenge() {
  const matches = [];
  for (const frame of document.querySelectorAll('iframe[src]')) {
    let url;
    try {
      url = new URL(frame.src);
    } catch {
      continue;
    }
    if (!/^https:\/\/(?:www\.)?(?:google\.com|recaptcha\.net)$/.test(url.origin)) continue;
    const path = /^\/recaptcha\/(?:api2|enterprise)\/(anchor|bframe)$/.exec(url.pathname);
    if (!path || url.searchParams.get('size') === 'invisible') continue;
    if (frame.closest('[inert], [aria-hidden="true"]') ||
        !frame.checkVisibility({visibilityProperty: true, opacityProperty: true})) continue;
    const {width, height} = frame.getBoundingClientRect();
    if (width < 32 || height < 32) continue;
    matches.push({frame, open: path[1] === 'bframe'});
  }
  // An open challenge takes precedence over a checkbox elsewhere on the page.
  const target = matches.find(match => match.open) ?? matches[0];
  if (!target) return false;
  target.frame.scrollIntoView({block: 'center', inline: 'nearest', behavior: 'instant'});
  target.frame.focus({preventScroll: true});
  return document.activeElement === target.frame;
}

chrome.action.onClicked.addListener(async tab => {
  if (tab.id == null) return;
  const tabId = tab.id;
  let text, title;
  try {
    const [response] = await chrome.scripting.executeScript({
      target: {tabId},
      func: focusChallenge
    });
    text = response?.result ? 'OK' : '—';
    title = response?.result ? 'reCAPTCHA focused' : 'No visible reCAPTCHA found';
  } catch {
    text = '!';
    title = 'Browser access to this page is unavailable';
  }
  // A closed tab no longer needs status feedback.
  await Promise.allSettled([
    chrome.action.setBadgeText({tabId, text}),
    chrome.action.setTitle({tabId, title})
  ]);
});
