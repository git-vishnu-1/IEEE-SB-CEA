const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

const publicAsset = (value) => {
  if (!value || !value.startsWith('./')) return value;
  return value.slice(1);
};

async function request(path, fallbackPath) {
  if (API_BASE) {
    try {
      const response = await fetch(`${API_BASE}${path}`);
      if (response.ok) return response.json();
    } catch {
      // Local JSON keeps the React example usable before the API is deployed.
    }
  }
  const fallback = await fetch(fallbackPath);
  if (!fallback.ok) throw new Error(`Unable to load ${fallbackPath}`);
  return fallback.json();
}

export const api = {
  publicSite: () => request('/public/site', '/data/site.json').catch(async () => ({
    homepage: null,
    config: {
      archiveUrl: 'https://ieeesbcea.com',
      email: 'admin@ieeesbcea.com',
      address: 'College of Engineering Adoor, Manakala PO, Adoor, Pathanamthitta, Kerala 691551',
    },
  })),
  events: () => request('/public/events', '/data/events.json').then((items) =>
    items.map((item) => ({
      ...item,
      image: publicAsset(item.image),
      gallery: item.gallery?.map(publicAsset),
    })),
  ),
  event: (id) => request(`/public/events/${encodeURIComponent(id)}`, '/data/events.json').then((data) => {
    const event = Array.isArray(data) ? data.find((item) => item.id === id) : data;
    if (!event) return null;
    return { ...event, image: publicAsset(event.image), gallery: event.gallery?.map(publicAsset) };
  }),
  achievements: () => request('/public/achievements', '/data/achievements.json').then((items) =>
    items.map((item) => ({ ...item, image: publicAsset(item.image) })),
  ),
  chapters: () => request('/public/chapters', '/data/chapters.json').then((items) =>
    items.map((item) => ({ ...item, logo: publicAsset(item.logo) })),
  ),
  execomIndex: () => request('/public/execom', '/data/execom/index.json'),
  execomTerm: (term) => request(`/public/execom/${encodeURIComponent(term)}`, `/data/execom/${term}.json`).then((data) => ({
    ...data,
    logo: publicAsset(data.logo),
    groups: data.groups?.map((group) => ({
      ...group,
      logo: publicAsset(group.logo),
      members: group.members?.map((member) => ({ ...member, photo: publicAsset(member.photo) })),
    })),
  })),
  resources: () => request('/public/resources', '/data/resources.json').then((data) => ({
    magazines: data.magazines?.map((item) => ({ ...item, cover: publicAsset(item.cover) })),
    speakers: data.speakers?.map((item) => ({ ...item, photo: publicAsset(item.photo) })),
  })),
};
