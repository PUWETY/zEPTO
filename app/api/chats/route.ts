import { NextResponse } from 'next/server';
export async function GET(){
  return NextResponse.json({ items:[
    { id:'1', title:'Welcome chat', updated_at: new Date().toISOString() },
    { id:'2', title:'Portfolio website plan', updated_at: new Date().toISOString() },
    { id:'3', title:'APK build attempt', updated_at: new Date().toISOString() },
  ]});
}
export async function POST(){ return NextResponse.json({ id:'new-id' }); }
