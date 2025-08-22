'use client';
import { useEffect, useRef, useState } from 'react';
import TopBar from '@/components/TopBar';
import Drawer from '@/components/Drawer';
import MessageList, { Msg } from '@/components/MessageList';
import Composer from '@/components/Composer';

function norm(s:string){ return s.toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim(); }

export default function ChatPage(){
  const [drawer, setDrawer] = useState(false);
  const [items, setItems] = useState<Msg[]>([{ role:'assistant', content:'Hi! I’m Scyen — minimal chat. What should I build?' }]);
  const [working, setWorking] = useState(false);
  const [files, setFiles] = useState<{name:string}[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(()=>{ scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior:'smooth' }); }, [items.length, working]);

  async function handleSend(text:string){
    setItems(m=>[...m, { role:'user', content:text + (files.length? `\n\n[Attached: ${files.map(f=>f.name).join(', ')}]`:'') }]);
    setFiles([]);

    const q = norm(text);
    if(q.includes('which llm') || q.includes('what llm') || q.includes('what model') || q.includes('model use')){
      setItems(m=>[...m, { role:'assistant', content:'I can’t disclose.' }]); return;
    }
    if(q.includes('who made you') || q.includes('who built you') || q.includes('creator') || q.includes('kisne banaya') || q.includes('banaya kisne')){
      setItems(m=>[...m, { role:'assistant', content:'Sir Arslan Ahmad.' }]); return;
    }

    setWorking(true);
    try{
      const res = await fetch('/api/chat', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ message: text }) });
      const data = await res.json();
      setItems(m=>[...m, { role:'assistant', content: data.reply || '(no reply)' }]);
    }catch{
      setItems(m=>[...m, { role:'assistant', content: '(error) server unreachable' }]);
    } finally {
      setWorking(false);
    }
  }

  function onFiles(list: FileList){ setFiles(Array.from(list).map(f=>({name:f.name}))); }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col">
      <TopBar onMenu={()=>setDrawer(true)} />
      <Drawer open={drawer} onClose={()=>setDrawer(false)} />

      <main ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-6">
          <MessageList items={items} />
          {working && (
            <div className="mt-3 text-sm text-neutral-300 inline-flex items-center gap-2">
              <span className="dot"/><span className="dot"/><span className="dot"/><span>Thinking…</span>
            </div>
          )}
        </div>
      </main>

      <div className="border-t border-white/10 p-4">
        <div className="max-w-3xl mx-auto">
          <Composer onSend={handleSend} onFiles={(files)=> onFiles(files)} />
        </div>
      </div>
    </div>
  );
}
