let cached = null;
let inflight = null;

export function loadRooms() {
  if (cached) return Promise.resolve(cached);
  if (inflight) return inflight;

  inflight = fetch(`${process.env.PUBLIC_URL || ""}/data/rooms.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      cached = data;
      return data;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

export function getRoomById(id) {
  return loadRooms().then((rooms) => rooms.find((r) => r.id === id));
}
