export function initDemoData(){
  const users = JSON.parse(localStorage.getItem('users')||'null');
  if(!users){
    const demo = [
      { id: 'u_admin', name: 'Admin', email: 'admin@cajuhub.com', phone: '', company: '', password: 'admin123', role: 'admin', verified: true },
      { id: 'u_user', name: 'Maria', email: 'maria@ex.com', phone: '', company: '', password: 'user123', role: 'user', verified: true }
    ];
    localStorage.setItem('users', JSON.stringify(demo));
  }
  const spaces = JSON.parse(localStorage.getItem('spaces')||'null');
  if(!spaces){
    const s = [
      { id: 's1', name: 'Sala de Reunião 1', capacity: 6, short: '• TV • AR • WiFi • Mesa extensa', desc: 'Mesa extensa, cadeiras, ar condicionado, TV para apresentação, wifi e tomadas.', image: '/spaces/image.png'},
      { id: 's2', name: 'Sala de Reunião 2', capacity: 6, short: '• TV • AR • WiFi • Mesa extensa', desc: 'Mesa extensa, cadeiras, ar condicionado, TV para apresentação, wifi e tomadas.', image: '/spaces/salareuniao1-2.png'},
      { id: 's_lab', name: 'Sala de Reunião Laboratório', capacity: 10, short: 'TV • Ar • Wifi • Tomadas extras', desc: 'Mesma estrutura de sala 1 e 2, com bancada e tomadas extras.' , image: '/spaces/salalab.png'},
      { id: 'aula1', name: 'Sala Formato Aula A', capacity: 30, short: 'TV • AR • Mesas individuais • Notebooks sob solicitação • Puffs', desc: 'Mesas individuais, ar, notebooks sob solicitação, puffs, TV, wifi.' , image: '/spaces/salaaula1.png'},
      { id: 'aula2', name: 'Sala Formato Aula B', capacity: 30, short: 'TV • AR • Mesas individuais • Notebooks sob solicitação • Puffs', desc: 'Mesas individuais, ar, notebooks sob solicitação, puffs, TV, wifi.' , image: '/spaces/salaaula2.png'},
      { id: 'aula3', name: 'Sala Formato Aula C', capacity: 30, short: 'TV • AR • Mesas individuais • Notebooks sob solicitação • Puffs', desc: 'Mesas individuais, ar, notebooks sob solicitação, puffs, TV, wifi.' , image: '/spaces/salaaula3.png'},
      { id: 'aula4', name: 'Sala Formato Aula D', capacity: 30, short: 'TV • AR • Mesas individuais • Notebooks sob solicitação • Puffs', desc: 'Mesas individuais, ar, notebooks sob solicitação, puffs, TV, wifi.' , image: '/spaces/salaaula1.png'},
      { id: 'audit', name: 'Auditório CajuHub', capacity: 50, short: 'TV • AR • Mesa Palestrante • Cadeiras individuais', desc: 'Cadeiras individuais, mesa para palestrante, coffee break, ar condicionado, wifi.' , image: '/spaces/auditoriocaju.png'},
      { id: 'cowork', name: 'Coworking', capacity: 70, short: 'TV • AR • Wifi • Som • Mesa coffee break • Variedade de cadeiras', desc: 'Variedade de cadeiras, mesas para notebooks, ar, TVs, som, wifi.' , image: '/spaces/salamaior.png'}
    ];
    localStorage.setItem('spaces', JSON.stringify(s));
  }
  const reservations = JSON.parse(localStorage.getItem('reservations')||'null');
  if(!reservations){
    localStorage.setItem('reservations', JSON.stringify([]));
  }
}
