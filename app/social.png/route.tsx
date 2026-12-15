import {ImageResponse} from 'next/og'
import {readFileSync} from 'node:fs'
export const dynamic='force-static'
export function GET(){
 const src='data:image/png;base64,'+readFileSync('public/headshot.png','base64')
 return new ImageResponse(<div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:65,width:'100%',height:'100%',background:'#f8f9fc',color:'#101116'}}>
 <div style={{display:'flex',flexDirection:'column'}}><span style={{fontSize:36,color:'#234ff1'}}>Full Stack Software Engineer</span>
 <span style={{fontSize:96,letterSpacing:-5}}>Rizki Sundara</span><span style={{fontSize:31}}>.NET   /   Go   /   SQL Server</span></div>
 <div style={{display:'flex',borderRadius:240,background:'#2852f5',overflow:'hidden'}}><img src={src} width={440} height={440} alt=""/></div>
 </div>,{width:1200,height:630})
}