const BASE = "/api";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const api = {
  searchCities: (q: string) =>
    get<{ data: any[] }>(`/cities?q=${encodeURIComponent(q)}`),

  getCity: (id: string) =>
    get<{ data: any }>(`/cities/${id}`),

  getUtilities: (cityId: string) =>
    get<{ data: any[] }>(`/utilities/${cityId}`),
};