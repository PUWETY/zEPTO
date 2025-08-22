'use client';
import { useEffect, useState } from 'react';
export default function Drawer({ open, onClose }:{ open:boolean, onClose:()=>void }){
  const [items,setItems]=useState<any[]>([]);
  useEffect(()=>{ if(open) fetch('/api/chats').then(r=>r.json()).then(d=> setItems(d?.items||[]) ).catch(()=> setItems([{id:'1',title:'Welcome chat'}])); },[open]);
  return (<>
    {open && <div className="fixed inset-0 bg-black/40 z-20" onClick={onClose}/>}
    {open && (
      <aside className="fixed left-0 top-0 h-full w-[82%] max-w-xs bg-neutral-950 border-r border-white/10 p-4 z-30">
        <div className="flex items-center justify-between mb-4">
          <div className="font-semibold">Chats</div>
          <button onClick={onClose} className="px-2 py-1 rounded-lg border border-white/10">✕</button>
        </div>
        <button className="w-full mb-3 px-3 py-2 rounded-lg bg-neutral-900 border border-white/10 text-sm hover:border-white/20">+ New task</button>
        <div className="space-y-1">
          {items.map((c:any)=> <a key={c.id} href={`/chat/${c.id}`} className="block px-3 py-2 rounded-lg hover:bg-white/5 text-sm border border-white/0 hover:border-white/10">{c.title}</a>)}
        </div>
      </aside>
    )}
  </>);
}
