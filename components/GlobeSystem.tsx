'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {Html,Line,OrbitControls} from '@react-three/drei';
import {mesh} from 'topojson-client';
import world from 'world-atlas/countries-110m.json';
import {useEffect,useMemo,useRef,useState,Component,type KeyboardEvent,type ReactNode} from 'react';
import {Group,Mesh,MeshBasicMaterial,Vector3} from 'three';
import type {Locale} from '../content/projects';

const rad=Math.PI/180;
const sorocaba={lat:-23.5015,lon:-47.4526};
export function geo(lat:number,lon:number,r=1){return new Vector3(r*Math.cos(lat*rad)*Math.sin(lon*rad),r*Math.sin(lat*rad),r*Math.cos(lat*rad)*Math.cos(lon*rad))}
const origin=geo(sorocaba.lat,sorocaba.lon,1.018);

function geographicLines(){const topology=world as any;const borders=mesh(topology,topology.objects.countries,(a:any,b:any)=>a!==b) as any;return borders.coordinates.map((line:any[])=>line.map(([lon,lat])=>geo(lat,lon,1.006)));}

function Scene({color,paused,reset,keyboardTurn}:{color:string;paused:boolean;reset:number;keyboardTurn:number}){
  const group=useRef<Group>(null);const marker=useRef<Mesh>(null);const pulse=useRef<MeshBasicMaterial>(null);const targetY=useRef(47.46*rad);
  const graticule=useMemo(()=>{const out:Vector3[][]=[];for(let lat=-75;lat<=75;lat+=15)out.push(Array.from({length:121},(_,i)=>geo(lat,-180+i*3,1.002)));for(let lon=0;lon<360;lon+=15)out.push(Array.from({length:61},(_,i)=>geo(-90+i*3,lon,1.002)));return out},[]);
  const borders:Vector3[][]=useMemo(()=>geographicLines(),[]);
  useEffect(()=>{targetY.current=47.46*rad},[reset]);
  useEffect(()=>{targetY.current+=keyboardTurn},[keyboardTurn]);
  useFrame((_,dt)=>{if(!group.current)return;const delta=(targetY.current-group.current.rotation.y)*Math.min(1,dt*4);group.current.rotation.y+=delta;if(!paused)targetY.current+=Math.min(dt,.05)*.15;if(marker.current&&pulse.current&&!paused){const scale=1+Math.sin(performance.now()/400)*.12;marker.current.scale.setScalar(scale);pulse.current.opacity=.45+Math.sin(performance.now()/400)*.18}});
  return <group ref={group}><mesh scale={1.003}><sphereGeometry args={[1,48,24]}/><meshBasicMaterial transparent opacity={.015} depthWrite/></mesh>{graticule.map((line,i)=><Line key={`grid-${i}`} points={line} color={color} lineWidth={.65} transparent opacity={.22} depthTest={false}/>)}{borders.map((line,i)=><Line key={`back-${i}`} points={line} color={color} lineWidth={.8} transparent opacity={.18} depthTest={false}/>)}{borders.map((line,i)=><Line key={`front-${i}`} points={line} color={color} lineWidth={1.05} transparent opacity={.82} depthTest/>)}<mesh ref={marker} position={origin}><sphereGeometry args={[.023,16,16]}/><meshBasicMaterial color={color}/></mesh><mesh position={origin}><ringGeometry args={[.045,.052,32]}/><meshBasicMaterial ref={pulse} color={color} transparent opacity={.7}/></mesh><Html position={origin} center distanceFactor={2.8}><span className="globe-marker-label">SOROCABA, BR</span></Html></group>
}

function Fallback(){return <svg viewBox="0 0 220 220" width="100%" height="100%" role="img" aria-label="Globe / Sorocaba"><g fill="none" stroke="var(--blue)" strokeWidth="1"><circle cx="110" cy="110" r="85"/>{[25,50,75].map(r=><ellipse key={r} cx="110" cy="110" rx={r} ry="85"/>)}{[-50,-25,0,25,50].map(y=><ellipse key={y} cx="110" cy={110+y} rx={Math.sqrt(85**2-y**2)} ry="10"/>)}<circle cx="110" cy="143" r="7"/></g><circle cx="110" cy="143" r="3" fill="var(--blue)"/></svg>}
class Boundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}render(){return this.state.failed?<Fallback/>:this.props.children}}
const ArrowIcon=({direction}:{direction:'left'|'right'})=><svg className="icon" viewBox="0 0 16 16" aria-hidden="true"><path d={direction==='right'?'M3 8h9M8 4l4 4-4 4':'M13 8H1M8 4L4 8l4 4'} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/></svg>;

export default function GlobeSystem({theme,locale}:{theme:string;locale:Locale}){
  const [paused,setPaused]=useState(false),[reset,setReset]=useState(0),[visible,setVisible]=useState(true),[keyboardTurn,setKeyboardTurn]=useState(0);const host=useRef<HTMLDivElement>(null);
  useEffect(()=>{setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));if(host.current)observer.observe(host.current);return()=>observer.disconnect()},[]);
  function onKeyDown(event:KeyboardEvent){if(!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();setPaused(true);setKeyboardTurn(turn=>turn+(event.key==='ArrowRight'?.12:-.12))}
  function locate(){setPaused(false);setReset(value=>value+1)}
  return <div className="globe" ref={host}><div className="globe-top mono"><span>FIG. 01 / GLOBAL SYSTEM</span><span>● SYS/001</span></div><div className="globe-stage"><Boundary><Canvas key={reset} role="img" tabIndex={0} aria-label={locale==='pt'?'Globo animado de Sorocaba':'Animated globe of Sorocaba'} onKeyDown={onKeyDown} camera={{position:[0,0,3.3],fov:43}} dpr={[1,1.5]} frameloop={visible&&!paused?'always':'demand'} fallback={<Fallback/>}><Scene color={theme==='light'?'#244ddc':'#7292ff'} paused={paused} reset={reset} keyboardTurn={keyboardTurn}/><OrbitControls enableZoom={false} enablePan={false} enableDamping={false}/></Canvas></Boundary></div><div className="globe-bottom mono"><span>SOROCABA / 23.5015° S / 47.4526° W</span><button onClick={locate}>{locale==='pt'?'LOCALIZAR':'LOCATE'}</button><button aria-label={paused?(locale==='pt'?'Retomar rotação':'Resume rotation'):(locale==='pt'?'Pausar rotação':'Pause rotation')} onClick={()=>setPaused(value=>!value)}>{paused?<ArrowIcon direction="right"/>:<span className="pause-icon" aria-hidden="true"/>}</button></div></div>
}
