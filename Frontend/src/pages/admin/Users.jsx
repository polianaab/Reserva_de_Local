import React, { useEffect, useState } from 'react';
import { getUsers, saveUsers } from '../../utils/storage';
export default function Users(){
  const [users, setUsers] = useState(getUsers());
  useEffect(()=> setUsers(getUsers()), []);
  function handleToggleRole(id){
    const next = getUsers().map(u=> u.id===id? {...u, role: u.role==='admin'?'user':'admin'} : u);
    saveUsers(next); setUsers(next);
  }
  function handleDelete(id){
    if(!confirm('Excluir usuário?')) return;
    const next = getUsers().filter(u=>u.id!==id); saveUsers(next); setUsers(next);
  }
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Usuários</h2>
      <div className="grid grid-cols-3 gap-4">
        {users.map(u=>(
          <div key={u.id} className="p-4 bg-white rounded shadow">
            <div className="font-semibold">{u.name}</div>
            <div className="text-sm text-gray-600">{u.email}</div>
            <div className="text-xs mt-2">Papel: {u.role}</div>
            <div className="mt-3 flex gap-2">
              <button onClick={()=>handleToggleRole(u.id)} className="px-3 py-1 border rounded">Alternar papel</button>
              <button onClick={()=>handleDelete(u.id)} className="px-3 py-1 bg-red-600 text-white rounded">Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
