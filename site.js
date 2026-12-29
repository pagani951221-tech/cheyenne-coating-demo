// 首屏：影片前半段是貼膜、後半段是撕膜。換顏色＝先把現在的撕掉，再貼新的
const film=$('#film'),V={},HALF=2,END=HALF-.02;let cur='a',want=null,on=false;
const vid=k=>V[k]||(V[k]=(()=>{const v=clip('m/'+k);film.append(v);load(v);return v})());
// 店名印在車上：t2 是膜上的字、t1 是白車上的字，照每一格膜背面的左右邊（EDGE，千分比）裁開，中間那段被捲起來的膜蓋住
const T1=$('#t1'),T2=$('#t2');
const cut=t=>{if(SM)return;const n=Math.min(239,Math.floor(t*60+.01)),r=EDGE.e[n<120?n:239-n],c=cover(film,1.6,0,1),px=(j,i)=>`${(c.x+r[i*2+j]/1000*c.W).toFixed(1)}px ${(c.y+EDGE.v[i]*c.H).toFixed(1)}px`,I=EDGE.v.map((_,i)=>i),b=film.clientHeight+9;
  const x=(j,i)=>(c.x+r[i*2+j]/1000*c.W).toFixed(1)+'px',z=I.length-1;
  T2.style.clipPath=`polygon(-9px 0,${x(0,0)} 0,${I.map(i=>px(0,i)).join()},${x(0,z)} ${b}px,-9px ${b}px)`;
  T1.style.clipPath=`polygon(${c.W+99}px 0,${x(1,0)} 0,${I.map(i=>px(1,i)).join()},${x(1,z)} ${b}px,${c.W+99}px ${b}px)`};
const show=v=>{for(const k in V)V[k].classList.toggle('on',V[k]==v)};
function lay(k){const v=vid(k);cur=k;want=null;document.documentElement.dataset.k=k;v.playbackRate=1;
  const go=()=>{if(cur!=k)return;v.currentTime=RM?END:0;show(v);cut(RM?END:0);if(!RM&&on)play(v)};v.readyState>1?go():v.addEventListener('loadeddata',go,{once:true})}
function pick(k){want=k;vid(k);if(RM)return lay(k);const v=V[cur];if(v.readyState<2)return lay(k);if(v.currentTime<HALF)v.currentTime=2*HALF-Math.max(v.currentTime,.05);v.playbackRate=2.4;play(v)}
let last=-1;const tick=()=>{const v=V[cur],t=v.currentTime;if(!RM&&v.classList.contains('on')&&t!=last){last=t;
    if(want){if(t>=2*HALF-.05||v.ended){v.pause();lay(want)}else cut(t)}else if(t>=END&&!v.paused){v.pause();v.currentTime=END;cut(END)}else cut(Math.min(t,END))}
  if(on)requestAnimationFrame(tick)};
vid('a');show(V.a);cut(0);lay('a');
seen(film,s=>{if(s==on)return;on=s;const v=V[cur];if(RM)return;if(on){if(want||v.currentTime<END-.02)play(v);requestAnimationFrame(tick)}else v.pause()});
addEventListener('resize',()=>cut(Math.min(V[cur].currentTime,END)));
$$('[name=k]').forEach(i=>i.addEventListener('click',()=>pick(i.value)));
if(!RM)addEventListener('load',()=>setTimeout(()=>{vid('b');vid('c')},2500));
// 做過的顏色
const S=$$('.s'),f=$('#f'),info=i=>{S.forEach((b,j)=>b.setAttribute('aria-pressed',i==j));const c=COL[i];$('#info').innerHTML=`${c[0]}，${c[1]}的${c[2]}。做在 ${c[3]} 上。<a href="#quote" data-c="${c[0]}">問這個顏色</a>`};
S.forEach((b,i)=>b.addEventListener('click',()=>info(i)));info(4);
// 店家的影片：靠近才載入，看得到才播；減少動態時只放封面
$$('.v').forEach(d=>{const v=clip('m/'+d.dataset.v,{loop:true});v.setAttribute('aria-hidden','true');d.append(v);if(RM)return;v.addEventListener('loadedmetadata',()=>{v.currentTime=+d.dataset.t},{once:true});near(d,()=>load(v));seen(d,s=>s?(load(v),play(v)):v.pause())});
// 估價單
const go=slip(()=>{const p=n=>picked(n)[0],c=f.col.value,film=/膜|皮|套餐/.test(p('item'))&&p('item')!='車體鍍膜';
  return ['橙巖你好，我想詢問估價：','項目：'+p('item'),film&&f.col.selectedIndex?'膜色：'+c:'','車型：'+p('car'),f.model.value.trim()?'車款：'+f.model.value.trim():'','車況：'+p('age'),'想請問大概的價格和可以施工的時間，謝謝！'].filter(Boolean).join('\n')});
f.addEventListener('input',go);f.addEventListener('submit',e=>e.preventDefault());
$('#info').addEventListener('click',e=>{const c=e.target.dataset.c;if(c){f.col.value=c;f.item.value=COL.find(o=>o[0]==c)[2]=='改色膜'?'改色膜':'犀牛皮，全車';go()}});
