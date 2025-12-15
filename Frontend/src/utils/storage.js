export function getUsers(){ return JSON.parse(localStorage.getItem('users')||'[]'); }
export function saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)); }
export function getSpaces(){ return JSON.parse(localStorage.getItem('spaces')||'[]'); }
export function saveSpaces(s){ localStorage.setItem('spaces', JSON.stringify(s)); }
export function getReservations(){ return JSON.parse(localStorage.getItem('reservations')||'[]'); }
export function saveReservations(r){ localStorage.setItem('reservations', JSON.stringify(r)); }
