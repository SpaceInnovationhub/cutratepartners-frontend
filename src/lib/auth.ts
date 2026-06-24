export function getToken() {
  if (typeof window === 'undefined') {
    return null;
  }

  return localStorage.getItem('access_token');
}

export function getRole() {
  if (typeof window === 'undefined') {
    return null;
  }

  return localStorage.getItem('role');
}

export function logout() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('role');
}