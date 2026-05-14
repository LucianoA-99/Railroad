/**
 * Train list with position and direction (map polling).
 * Backend: GET /trenes → { trenes: [...] } (requires `x-user-role`: Admin or Observer).
 */
export async function getTrenes() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const res = await fetch('http://localhost:3000/trenes', {
    headers: {
      'x-user-role': user.rol || 'Observer'
    }
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || `Error ${res.status} loading trains`);
  }
  return res.json() as Promise<{ trenes: unknown[] }>;
}
