/* ---------- step config ---------- */
const STEPS = [
  {label:'開始',         short:'開始'},
  {label:'安全提醒',     short:'安全提醒'},
  {label:'認識頑固型憂鬱症', short:'認識 TRD'},
  {label:'為什麼討論 Spravato', short:'為何 Spravato'},
  {label:'治療流程',     short:'治療流程'},
  {label:'可能的幫助',   short:'潛在效益'},
  {label:'風險與副作用', short:'風險副作用'},
  {label:'替代方案',     short:'替代方案'},
  {label:'價值澄清',     short:'價值澄清'},
  {label:'常見問題',     short:'常見問題'},
  {label:'治療傾向',     short:'治療傾向'},
  {label:'查看摘要',     short:'摘要'}
];
let cur = 0;
let role = '病人';

/* ---------- build top nav ---------- */
const navInner = document.getElementById('stepnav-inner');
STEPS.forEach((s,i)=>{
  if(i===0) return; // hide landing from nav
  const b=document.createElement('button');
  b.innerHTML='<span class="num">'+i+'</span>'+s.short;
  b.dataset.idx=i;
  b.onclick=()=>go(i);
  navInner.appendChild(b);
});

/* ---------- FAQ data ---------- */
const FAQ=[
  ['這是不是最後的手段？用了沒效，我就真的沒救了？','絕對不是最後手段。精神醫學上永遠有不同的選項與組合可以嘗試。','這是許多患者極大的恐懼，但答案是絕對不是。Spravato 只是針對大腦另一種受體（麩胺酸）的一種「新策略」，而非「最後的底牌」。大腦非常複雜，即使這個治療的反應不如預期，我們仍然有 ECT、rTMS 或是不同口服藥物與心理治療的組合可以調整。治療是一段動態的過程，不是一翻兩瞪眼的單一賭注。'],
  ['Spravato 跟一般口服抗憂鬱藥究竟有什麼不同？','一般口服藥物主要調節血清素，見效需數週；Spravato 調節麩胺酸，能促進神經重新連結，有機會在數天內見效。','傳統口服藥像是慢慢為枯萎的植物根部澆水，需要幾週的時間讓土壤吸收養分（血清素機制）；而 Spravato 的機轉則像是直接刺激植物生出新的根鬚與枝枒（調節麩胺酸與增強神經可塑性），因此它產生臨床反應的速度通常較快。但請記得，兩者不是競爭關係，Spravato 必須與口服藥物搭配使用，才能達到穩定的效果。'],
  ['效果真的會很快嗎？我明天就會好嗎？','部分患者在用藥後數小時到幾天內會感覺到憂鬱減輕，但並非所有人都能像開關一樣立即見效。','研究顯示，在與口服藥物妥善併用的情況下，Spravato 有機會在短時間內減輕沉重的憂鬱與急性危機感。然而，大腦神經網絡的修復與重塑需要時間，我們不會把它看作是一勞永逸的神奇魔法，而是幫助您度過目前最黑暗、最危險時刻的過渡橋樑。'],
  ['是不是用了這個鼻噴劑，我就比較不會想自殺了？','它能減輕導致您產生自殺念頭的「嚴重憂鬱症狀」，但目前無法保證能直接、長久地預防自殺。','當深沉的痛苦與絕望感等憂鬱症狀獲得緩解時，自傷的念頭往往也會隨之降低。但我們必須誠實說明，目前的臨床數據尚無法確知它是否能完全且長期地「預防」自殺行為。因此，治療期間仍需高度依賴醫療團隊的持續追蹤與家人的密切陪伴。'],
  ['這項自費治療是不是保證有效？','醫學上沒有任何一項精神科治療是保證對所有人有效的。','就像所有影響大腦的治療一樣，每個人的神經系統對藥物的反應存在個體差異。有些患者反應極佳，但也有部分患者覺得改善幅度有限。我們會在療程的前幾次密切評估您的主觀反應與客觀數據，如果效果不好，我們隨時可以煞車並改變策略。'],
  ['它屬於第三級管制藥品，我會不會成癮？','具有潛在的心理依賴與濫用風險，因此受到法規嚴格控管，絕對不可自行帶回家使用。','Spravato 的主成分與 ketamine 結構相關，確實具有被濫用與產生心理依賴的潛在風險。但請放心，由於這項治療有著極其嚴格的給藥規範：只能在醫院內由醫護人員親眼監督給藥、依循固定頻率與安全劑量、且空瓶會由院方回收無法帶回家，因此在常規醫療的嚴密監控下，成癮的風險已被降至最低。'],
  ['具體來說，副作用到底有多不舒服？','最常見為解離（不真實感）、頭暈、鎮靜想睡與血壓暫時飆升。','除了常見的解離感與極度困倦外，部分患者會經歷嚴重的噁心、嘔吐或焦慮感。這些副作用通常在噴藥後四十分鐘內達到高峰，並在休息留觀的兩小時內逐漸消散。這正是我們要求您絕對不能在當天開車，且必須在醫院安靜休息的原因。'],
  ['接受這項治療，我是不是一定要住院？','不一定。可以在門診或日間照護中心進行，但每次需留院觀察至少兩小時。','Spravato 可以在門診情境下安全執行，前提是醫療院所有足夠的空間與監測設備讓您留觀。但如果醫師經專業評估，認為您的自殺風險處於極高狀態，為了您的絕對生命安全，仍會強烈建議您進入急性病房接受住院治療，而 Spravato 治療絕無法取代病房所提供的全天候安全保護。'],
  ['它與 rTMS 或 ECT 相比，到底該怎麼選？','ECT 療效最強但需麻醉；rTMS 副作用極低但見效需數週；Spravato 見效較快但伴隨解離與血壓風險。','這就像是在選擇長途旅行的交通工具：高鐵（Spravato，速度快、費用高、有特定限制與副作用風險）、平穩的火車（rTMS，慢但舒適副作用低）、或是飛機（ECT，最快最有效但需要麻醉準備）。我們需要檢視您目前的生活型態與急迫性，看看哪一種最適合現在的您。'],
  ['家屬在這個治療過程中可以發揮什麼作用？','陪伴留觀、協助安全交通、持續觀察情緒變化。','家屬是撐起這張安全網極其重要的支柱。您需要協助安排每次兩小時的陪同留觀與安全的交通接送。在非治療期間，請協助觀察患者情緒的微小變化，並給予不帶評價的傾聽（謹記「1 問、2 應、3 轉介」的守門人原則）。'],
  ['若我看完這些資訊還是很猶豫不決，該怎麼辦？','完全沒關係，重大決策本來就需要時間消化。','不需要在今天就逼迫自己做出完美的決定。您可以將這份網站生成的摘要報告帶回去，跟家人好好討論幾天。我們也可以先維持原本的口服藥物治療，或選擇調整其他副作用較小的方案。重要的是，您清楚知道自己手上有哪些牌可以打。']
];
const faqlist=document.getElementById('faqlist');
FAQ.forEach((f,i)=>{
  const d=document.createElement('div');d.className='faq-item';
  d.innerHTML='<button class="faq-q">'+f[0]+'</button>'+
    '<div class="faq-a"><div class="short">'+f[1]+'</div><p>'+f[2]+'</p></div>';
  d.querySelector('.faq-q').onclick=()=>d.classList.toggle('open');
  faqlist.appendChild(d);
});

/* ---------- option highlight ---------- */
document.querySelectorAll('.opt input').forEach(inp=>{
  inp.addEventListener('change',()=>{
    const grp=inp.closest('[data-radio],[data-check]');
    if(inp.type==='radio'){
      grp.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));
      inp.closest('.opt').classList.add('sel');
    }else{
      inp.closest('.opt').classList.toggle('sel',inp.checked);
      // enforce max
      const max=grp.dataset.max;
      if(max){
        const checked=grp.querySelectorAll('input:checked');
        if(checked.length>+max){inp.checked=false;inp.closest('.opt').classList.remove('sel');}
      }
    }
  });
});
function sv(id){document.getElementById(id+'_v').textContent=document.getElementById(id).value;}

/* ---------- role ---------- */
function setRole(r){
  role=r;
  document.getElementById('vc-patient').style.display = (r==='家屬')?'none':'block';
  document.getElementById('vc-family').style.display  = (r==='家屬')?'block':'none';
  document.getElementById('vc-title').textContent = (r==='家屬')?'家屬支持與評估':'您心裡最在乎的是什麼？';
  go(1);
}

/* ---------- navigation ---------- */
function render(){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('show',+p.dataset.step===cur));
  navInner.querySelectorAll('button').forEach(b=>b.classList.toggle('active',+b.dataset.idx===cur));
  // active nav into view
  const ab=navInner.querySelector('button.active'); if(ab) ab.scrollIntoView({inline:'center',block:'nearest'});
  // nav row visibility
  const navrow=document.getElementById('navrow');
  navrow.style.display = (cur===0||cur===1||cur===11)?'none':'flex';
  document.getElementById('prevBtn').textContent='上一步';
  document.getElementById('nextBtn').textContent = (cur===10)?'查看摘要':'下一步';
  if(cur===11) buildSummary();
  window.scrollTo({top:0,behavior:'smooth'});
}
function go(i){cur=Math.max(0,Math.min(STEPS.length-1,i));render();}
function next(){if(cur===10){go(11);}else go(cur+1);}
function prev(){go(cur-1);}
function restart(){
  document.querySelectorAll('input[type=radio],input[type=checkbox]').forEach(i=>{i.checked=false;});
  document.querySelectorAll('.opt.sel').forEach(o=>o.classList.remove('sel'));
  document.querySelectorAll('textarea').forEach(t=>t.value='');
  ['p_dissoc','p_ready'].forEach(id=>{document.getElementById(id).value=5;sv(id);});
  go(0);
}

/* ---------- summary ---------- */
function val(name){const el=document.querySelector('input[name="'+name+'"]:checked');return el?el.value:'';}
function vals(name){return [...document.querySelectorAll('input[name="'+name+'"]:checked')].map(e=>e.value).join('、');}
function scaleLabel(v,low,mid,high){v=+v;return (v<=3?low:v<=7?mid:high)+'（'+v+'/10）';}
function item(l,v,full){const empty=!v;return '<div class="sum-item'+(full?' full':'')+'"><div class="l">'+l+'</div><div class="v'+(empty?' empty':'')+'">'+(empty?'（未填寫）':v)+'</div></div>';}

function buildSummary(){
  const roleName = role==='醫師帶著看' ? '醫師帶著看' : role;
  let html='<div class="card tint-blue" style="margin-top:6px"><b style="color:var(--navy)">填寫身分：</b>'+roleName+'</div><div class="sum-grid">';
  if(role==='家屬'){
    html+=item('家屬最沉重的擔憂', vals('f_worry'), true);
    html+=item('陪伴與接送配合度', val('f_support'));
    html+=item('家屬想問醫師的問題', document.getElementById('f_question').value, true);
  }else{
    html+=item('最迫切的困境', val('p_struggle'), true);
    html+=item('最在意的核心因素', vals('p_factors'), true);
    html+=item('解離接受度', scaleLabel(document.getElementById('p_dissoc').value,'極度恐懼','有些擔心但可嘗試','願意忍受'));
    html+=item('治療準備度', scaleLabel(document.getElementById('p_ready').value,'不太想嘗試','有些意願','非常願意'));
    html+=item('留觀與交通可行性', val('p_logistics'));
  }
  html+=item('治療傾向', val('pref'), true);
  html+=item('其他想告訴醫師的話', document.getElementById('pref_note').value, true);
  html+='</div>';
  document.getElementById('summary').innerHTML=html;
}

render();
