function parseAnnouncement(value) {
  if (!value || typeof value !== 'object') return null;
  const { id, title, message, action } = value;
  if (typeof id !== 'string' || !/^[a-z0-9-]{1,80}$/.test(id)) return null;
  if (typeof title !== 'string' || title.length > 90 || !title.trim()) return null;
  if (typeof message !== 'string' || message.length > 480 || !message.trim()) return null;
  if (!['notice', 'ilumin8-migration'].includes(action)) return null;
  return { id, title, message, action };
}

function createWindowsAnnouncements({ origin, fetchAnnouncement = fetch, readSeen, writeSeen, notify, prompt, open, now = Date.now }) {
  let current = null;
  let fetching = false;
  let prompting = false;
  let nextFetch = 0;
  let seen;
  let lastNotified;

  async function poll(window) {
    if (!fetching && now() >= nextFetch) {
      fetching = true;
      nextFetch = now() + 5 * 60_000;
      try {
        const response = await fetchAnnouncement(origin + '/windows-announcement.json', {
          redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(6_000),
        });
        if (response.status === 404) current = null;
        if (response.ok) {
          const body = await response.text();
          current = body.length <= 2_048 ? parseAnnouncement(JSON.parse(body)) : null;
        }
      } catch {
        current = null;
      } finally {
        fetching = false;
      }
    }
    const message = current;
    if (!message || prompting) return;
    prompting = true;
    try {
      if (!seen) {
        const saved = await readSeen();
        seen = new Set(Array.isArray(saved) ? saved.filter(v => typeof v === 'string').slice(-80) : []);
      }
      if (seen.has(message.id)) return;
      if (!window()) {
        if (lastNotified !== message.id) {
          lastNotified = message.id;
          notify(message.title, message.message, open);
        }
        return;
      }
      const choice = await prompt(message, window());
      if (choice !== 'seen') return;
      seen.add(message.id);
      await writeSeen([...seen].slice(-80));
    } finally {
      prompting = false;
    }
  }

  return { poll };
}

module.exports = { createWindowsAnnouncements, parseAnnouncement };
