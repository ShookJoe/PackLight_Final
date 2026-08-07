import axios from 'axios';

// Plain REST calls to Realtime Database

// From Firebase Console Realtime Database
const BACKEND_URL = 'https://packlight-84e4c-default-rtdb.firebaseio.com';

export const PACK_ID = 'default-pack';

export async function fetchItems(packId = PACK_ID) {
  const response = await axios.get(
    `${BACKEND_URL}/packs/${packId}/items.json`
  );

  const items = [];
  for (const key in response.data) {
    items.push({ id: key, ...response.data[key] });
  }
  return items;
}

export async function addItem(itemData, packId = PACK_ID) {
  const response = await axios.post(
    `${BACKEND_URL}/packs/${packId}/items.json`,
    { ...itemData, createdAt: new Date().toISOString() }
  );
  // Realtime Database returns the generated push id as { name: "..." }.
  return response.data.name;
}

export function updateItem(itemId, itemData, packId = PACK_ID) {
  return axios.put(
    `${BACKEND_URL}/packs/${packId}/items/${itemId}.json`,
    itemData
  );
}

export function deleteItem(itemId, packId = PACK_ID) {
  return axios.delete(`${BACKEND_URL}/packs/${packId}/items/${itemId}.json`);
}

// Pack-level fields (trip date) live directly on the pack node, above items.
export async function fetchPack(packId = PACK_ID) {
  const response = await axios.get(`${BACKEND_URL}/packs/${packId}.json`);
  return response.data || {};
}

export function updateTripDate(tripDate, packId = PACK_ID) {
  return axios.patch(`${BACKEND_URL}/packs/${packId}.json`, {
    tripDate: tripDate.toISOString(),
  });
}
