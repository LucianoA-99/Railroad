/**
 * Estado de trenes con posición y dirección (polling del mapa).
 * Backend: GET /trenes → { trenes: [...] } (requiere x-user-role: Admin u Observador).
 */
export async function getTrenes() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const res = await fetch('http://localhost:3000/trenes', {
    headers: {
      'x-user-role': user.rol || 'Observador'
    }
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || `Error ${res.status} al obtener trenes`);
  }
  return res.json() as Promise<{ trenes: unknown[] }>;
}
