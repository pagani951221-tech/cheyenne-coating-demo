// 估價訊息：選項目＋車型＋車況 → 組成一段訊息 → 複製並開 LINE。每頁放 <form class="q" data-quote></form>，樣式各頁自己寫 .q-*。
{
  const LINE='https://line.me/R/ti/p/@cpc_artist';
  const SVC=['車體鍍膜','犀牛皮・全車','犀牛皮・局部','改色膜','A+B 客製套餐','洗車・內裝護理'];
  const CAR=['轎車','休旅車','大型車或進口車'];
  const AGE=['新車（剛交車或還沒交）','開 1–3 年','開 3 年以上'];
  const opts=(name,type,list,on)=>list.map((t,i)=>`<label class="q-o"><input type="${type}" name="${name}" value="${t}"${i===on?' checked':''}><span>${t}</span></label>`).join('');
  document.querySelectorAll('[data-quote]').forEach((f,n)=>{
    f.innerHTML=`<fieldset class="q-f"><legend>想做什麼<small>可以複選</small></legend><div class="q-opts">${opts('svc','checkbox',SVC,-1)}</div></fieldset>
<fieldset class="q-f"><legend>車型</legend><div class="q-opts">${opts('car','radio',CAR,0)}</div></fieldset>
<fieldset class="q-f"><legend>車況</legend><div class="q-opts">${opts('age','radio',AGE,0)}</div></fieldset>
<div class="q-ins"><label class="q-in"><span>車款與年份</span><input name="model" autocomplete="off" placeholder="例：Model Y 2024"></label>
<label class="q-in"><span>想加註的（選填）</span><input name="note" autocomplete="off" placeholder="例：只做前保桿和引擎蓋、想要消光灰"></label></div>
<div class="q-out"><p class="q-cap">會傳給店家的訊息</p><output class="q-msg" for=""></output></div>
<div class="q-acts"><a class="btn q-line" href="${LINE}" target="_blank" rel="noopener">複製訊息，開 LINE 傳給店家</a><button type="button" class="q-copy">只複製訊息</button></div>
<p class="q-tip" aria-live="polite"></p>`;
    const msg=f.querySelector('.q-msg'),tip=f.querySelector('.q-tip');
    const val=k=>[...f.querySelectorAll(`[name="${k}"]:checked`)].map(i=>i.value);
    const text=()=>{const s=val('svc'),m=f.model.value.trim(),o=f.note.value.trim();
      return ['橙巖你好，我想詢問估價：',`項目：${s.length?s.join('、'):'（還沒選）'}`,`車型：${val('car')[0]}`,`車款：${m||'（還沒填）'}`,`車況：${val('age')[0]}`,o&&`備註：${o}`,'想請問大概的價格和可以施工的時間，謝謝！'].filter(Boolean).join('\n')};
    const draw=()=>{msg.textContent=text()};
    f.addEventListener('input',draw);f.addEventListener('change',draw);f.addEventListener('submit',e=>e.preventDefault());draw();
    const copy=t=>navigator.clipboard?navigator.clipboard.writeText(t).catch(()=>old(t)):Promise.resolve(old(t));
    const old=t=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();document.execCommand('copy');a.remove()};
    const ok=()=>{if(val('svc').length)return true;tip.textContent='先選一個想做的項目';f.querySelector('[name=svc]').focus();return false};
    f.querySelector('.q-copy').addEventListener('click',()=>{if(ok())copy(text()).then(()=>tip.textContent='已複製，可以貼到 LINE 或簡訊')});
    f.querySelector('.q-line').addEventListener('click',e=>{if(!ok()){e.preventDefault();return}copy(text());tip.textContent='已複製訊息，在 LINE 聊天室貼上就能傳'});
  });
}
