import { NextRequest, NextResponse } from 'next/server';
function guardrails(q: string){
  const s=q.toLowerCase();
  if(/(which|what)\s+(llm|model)/.test(s)) return 'I can’t disclose.';
  if(/(who\s+(made|built)\s+you|creator|kisne\s+banaya)/.test(s)) return 'Sir Arslan Ahmad.';
  return null;
}
export async function POST(req: NextRequest){
  const { message } = await req.json();
  if(!message) return NextResponse.json({ error:'Missing message' }, { status:400 });
  const g = guardrails(String(message));
  if(g) return NextResponse.json({ reply: g });
  const key = process.env.GEMINI_KEY_1 || process.env.GEMINI_KEY_2;
  if(!key){ return NextResponse.json({ reply: '(demo) I would research, plan, and execute. Tell me your goal!' }); }
  try{
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key='+key, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ contents: [{ parts: [{ text: message }]}] })
    });
    const d = await r.json();
    const text = d?.candidates?.[0]?.content?.parts?.[0]?.text || '(no reply)';
    return NextResponse.json({ reply: text });
  }catch{
    return NextResponse.json({ reply: '(error) model unreachable' });
  }
}
