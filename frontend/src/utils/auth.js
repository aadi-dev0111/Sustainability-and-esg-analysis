export function getStoredUser(){
  try {
    const raw = localStorage.getItem('user');
    if(!raw || raw === 'undefined' || raw === 'null') return null;
    return JSON.parse(raw);
  } catch (err) {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    return null;
  }
}
