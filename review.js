const Review = (function buildReview(){
  const isTarget=()=>typeof CUR_KEY==="undefined"||CUR_KEY==="weld_co2"||CUR_KEY==="weld_arc";
  const tidy=s=>String(s||"").replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,"($1)÷($2)").replace(/<sup>/g,"^").replace(/<br\s*\/?>|<\/li>/gi," ").replace(/<[^>]*>/g,"").replaceAll("&nbsp;"," ").replaceAll("&lt;","<").replaceAll("&gt;",">").replaceAll("&amp;","&").replace(/\s+/g," ").trim();
  const norm=s=>tidy(s).toLowerCase().replace(/[^\da-z가-힣]/g,"");
  const plainNeg=/아닌\s*(것|내용|항목|경우|방법|이유|사항|기호|법|재료|종류|요인|뜻|대상)|않[은는]\s*(것|내용|항목|경우|사항|방법|대상)|틀린|틀리게|부적절한|부적당한|단점이\s*아닌|잘\s*못|(?:거리|관계|관련[성도]?)[가이]?\s*(?:가장\s*)?(?:먼|적은|작은|없는)|관련[성이 ]*가?\s*가장\s*(작|적)|해당[^\s]*\s*않|볼\s*수\s*없|옳지\s*못/;
  const splitEx=s=>s.split(/<br\s*\/?>|<\/li>|(?<=[다요음임됨])\.\s+|(?=[①②③④])/).map(tidy).filter(t=>t.length>3);
  const sign=(it,x=it.raw||it)=> (x.q+"|"+x.o.join("|")+"|"+x.a).split("").reduce((a,b)=>Math.imul(a^b.charCodeAt(0),16777619),2166136261)>>>0;
  function written(it){
    const row=newer[it.id]||window.CBT_REASONS?.[it.id];
    return row&&row.length>=6&&row[0]===sign(it)?row:null;
  }
  /* ── 해설 파일 받기 ──
     첫 화면에서는 해설을 하나도 받지 않고, 문제를 풀거나 해설을 펼칠 때 그 회차의 파일만 한 번 받아요.
     2015-08-16 이후 회차는 study/<회차>.js에 나눠 뒀어요. 값은 파일 내용으로 만든 버전이고 node study/build.js --write 가 채워요. */
  const packs={
    "2026-05-02":"cb6d5fc072-118850",
    "2026-03-01":"e75e22a159-143979",
    "2025-08-03":"46b5ad0b48-90962",
    "2025-05-02":"65e5213aff-125916",
    "2025-03-01":"d2f9b6e977-204632",
    "2024-08-03":"66e2e9a2a1-191111",
    "2024-05-02":"f3b133fb4e-195580",
    "2024-03-01":"95db2a40c0-194700",
    "2023-08-03":"f5b51f7abb-193048",
    "2023-05-02":"e24b38b798-194724",
    "2023-03-01":"4a595ee3d6-193963",
    "2022-04-24":"11c057d5b4-192018",
    "2022-03-05":"b55a8866da-194178",
    "2021-08-14":"0079953f3e-173067",
    "2021-05-15":"2ad26ef715-196191",
    "2021-03-07":"50e0107afc-188239",
    "2020-09-26":"16f2306dad-179523",
    "2020-08-22":"2e506efc65-184597",
    "2020-06-06":"5ccd8d828e-185002",
    "2019-08-04":"15e85ffb9b-178600",
    "2019-04-27":"65b79214c6-197418",
    "2019-03-03":"1eb6a5eb48-180642",
    "2018-08-19":"d28e370ea3-196692",
    "2018-04-28":"906b046bfc-192042",
    "2018-03-04":"17f22d4b48-190482",
    "2017-08-26":"fc7106140e-187499",
    "2017-05-07":"7d9814909a-199992",
    "2017-03-05":"a9ebd31e1c-188891",
    "2016-08-21":"03337ec715-181858",
    "2016-05-08":"0241ac5b57-174569",
    "2016-03-06":"3d26c62541-198417",
    "2015-08-16":"27ef4a66cb-190287"
  };
  // 회차별 파일을 만들 때 쓴 원본의 버전이에요. index.html에 적힌 버전이 이것과 다르면 원본을 통째로 받아 새로 고친 해설을 보여 줘요.
  const made={"review-data.js":"c7ff38595d-4055220"};
  // 나누지 않은 회차(2015-05-31과 그 전)는 index.html의 #studyFiles에 적힌 파일을 통째로 받아요.
  const inPage=typeof document!=="undefined",files=new Map(),pulled=new Map(),newer={};
  if(inPage){
    window.CBT_REASONS||={};
    window.CBT_REVIEW_SUPPLEMENT||={};
    for(const tag of document.getElementById("studyFiles")?.content.querySelectorAll("script[src]")||[]){
      const src=tag.getAttribute("src");
      files.set(src.replace(/\?.*$/,"").replace(/^.*\//,""),src);
    }
    for(const tag of document.scripts)if(/\/review-data[^/]*\.js/.test(tag.src))pulled.set(tag.getAttribute("src"),"ok");
  }
  function parts(rid){
    if(packs[rid]){
      const src=files.get("review-data.js");
      return ["./study/"+rid+".js?v="+packs[rid],...(src&&src.split("?v=")[1]!==made["review-data.js"]?[src]:[])];
    }
    const rest=[...files].filter(([name])=>!(name in made)).map(([,src])=>src);
    return rest.length?rest:[[...pulled.keys()].find(src=>/2015-05-31/.test(src))||"./review-data-2015-05-31.js"];
  }
  function pull(src){
    if(pulled.has(src))return;
    pulled.set(src,"load");
    const base=window.CBT_REASONS,tag=document.createElement("script");
    tag.src=src;
    tag.onload=()=>{
      // 원본 review-data.js는 CBT_REASONS를 새것으로 바꿔 놓아요. 다른 회차의 해설이 사라지지 않게 따로 담고 되돌려요.
      if(window.CBT_REASONS!==base){Object.assign(newer,window.CBT_REASONS);window.CBT_REASONS=base}
      pulled.set(src,"ok");redraw();
    };
    tag.onerror=()=>{pulled.set(src,"no");tag.remove();redraw()};
    document.head.appendChild(tag);
  }
  function prepare(rid,again){
    if(!inPage||!rid)return;
    for(const src of parts(rid)){
      if(again&&pulled.get(src)==="no")pulled.delete(src);
      pull(src);
    }
  }
  function state(rid){
    const all=inPage?parts(rid).map(src=>pulled.get(src)):[];
    return all.includes("no")?"no":all.every(x=>x==="ok")?"ok":"load";
  }
  const load=rid=>new Promise(done=>{
    prepare(rid,true);
    const look=setInterval(()=>{const now=state(rid);if(now!=="load"){clearInterval(look);done(now==="ok")}},30);
  });
  const again=el=>{const it=Q[el.dataset.wait];prepare(it.rid,true);el.outerHTML=html(it.id,Number(el.dataset.mine)||0)};
  function redraw(){
    for(const el of document.querySelectorAll(".reasonNote[data-wait]")){
      const it=Q[el.dataset.wait];
      if(it&&state(it.rid)!=="load")el.outerHTML=html(it.id,Number(el.dataset.mine)||0);
    }
    for(const el of document.querySelectorAll("[data-basic]")){
      const it=Q[el.dataset.basic];
      if(!it||state(it.rid)!=="ok")continue;
      el.innerHTML=el.closest("#reviewSample")?reviewText(it.id,basic(it)):basic(it);
      el.removeAttribute("data-basic");
    }
  }
  if(inPage){
    document.addEventListener("toggle",e=>{
      if(e.target.open)for(const el of e.target.querySelectorAll(".reasonNote[data-wait]"))if(!el.closest("details:not([open])"))again(el);
    },true);
    document.addEventListener("click",e=>{const el=e.target.closest?.("[data-again]")?.closest("[data-wait]");if(el)again(el)});
  }
  const lessonCache=new Map();
  function lesson(it){
    const key=typeof CUR_KEY==="undefined"?"safety":CUR_KEY;
    if(!lessonCache.has(key)){
      const source=typeof Basics!=="undefined"?Basics.units():[];
      const notes=typeof getConceptPack==="function"?getConceptPack().items:[];
      lessonCache.set(key,[...source,...notes].map(u=>({u,keys:[...new Set((u.keywords||[]).map(norm).filter(t=>t.length>=2&&!/^(용접|아크|재해|교육|작업|금속|관리|보호구|원인|전류|전압|위험|법령|안전|변형|금지|전기|검사|강도|도면|가스|재료|사고|접지|규정|조건|방법|점검|구조)$/.test(t)))]})));
    }
    const stem=norm(it.q), proof=norm(it.ex), right=norm(it.o[it.a-1]);
    let best=0,pick;
    for(const {u,keys} of lessonCache.get(key)){
      if(u.s&&u.s!==it.s&&key==="safety")continue;
      if(u.id==="s106"&&!/라인|스태프|조직형/.test(stem))continue;
      let score=0;
      for(const term of keys){
        if(/^\d+$/.test(term))continue;
        if(term.length<3&&!/TIG|MIG|MAG|기공|용입|피닝|버드|수축|전도|압력|침탄|질화|피치|치수|용착|분진|진동/i.test(term))continue;
        const direct=stem.includes(term);
        if(!direct&&!(right.includes(term)&&proof.includes(term)))continue;
        if(direct&&!proof.includes(term)&&!right.includes(term)&&term.length<5)continue;
        score+=Math.min(7,term.length)+(direct?2:0)+(proof.includes(term)?2:0);
      }
      if(score>=7&&score>best){best=score;pick=u}
    }
    return pick;
  }
  function numberValue(t){
    const m=tidy(t).replace(/(?<=\d),(?=\d{3})/g,"").match(/^(-?\d+(?:\.\d+)?)\s*([^\d]*)$/);
    return m?[Number(m[1]),m[2]]:null;
  }
  // 같은 종목에서 실제로 그 용어를 정답으로 묻는 정의형 문항만 보충 예시로 써요.
  const termBank=new Map();
  function knownTerm(t){
    const k=norm(t);
    if(k.length<2||k.length>16||/\d/.test(k)||!/^[가-힣a-z]+$/.test(k))return "";
    const key=typeof CUR_KEY==="undefined"?"safety":CUR_KEY;
    if(!termBank.has(key)){
      const bank=new Map();
      for(const id of ALL){
        const item=Q[id],question=tidy(item.q),name=tidy(item.o[item.a-1]),tag=norm(name);
        if(item.fig||item.out||tag.length<2||tag.length>16||bank.has(tag)||name.length>28||question.length>135)continue;
        if(plainNeg.test(question)||/다음의|다음과|가장|그림|법령|규칙|기준|이 중|아래|[ㄱㄴ㉠①]|몇 |보기|빈칸|ᄀ|옳은/.test(question))continue;
        if(!/(?:무엇이?라(?:고)?\s*하는가|무엇인가|명칭은|이름은|용어는)\s*\?$/.test(question))continue;
        if(!norm(item.ex).includes(tag))continue;
        bank.set(tag,"이 용어가 답인 예를 볼까요? “"+question+"” → "+name+" ("+item.rlabel+" "+item.n+"번)");
      }
      termBank.set(key,bank);
    }
    return termBank.get(key).get(k)||"";
  }
  function contrast(opts,i,a,neg){
    const mine=opts[i],key=opts[a];
    if(!mine||!key)return "두 그림에서 모양과 표시 위치를 확인하세요. 판별 단서는 정답 그림과 함께 기본 해설에 있어요.";
    const words=s=>s.match(/[-+]?\d+(?:[.,]\d+)*\s*(?:[a-zA-Z%℃㎜㎝㎡]+|시간|개월|일|분|명|회|년|주|톤)?|[가-힣a-zA-Z]+/g)||[];
    const one=words(mine),two=words(key);
    let begin=0,end=0;
    while(begin<Math.min(one.length,two.length)&&one[begin]===two[begin])begin++;
    while(end<Math.min(one.length,two.length)-begin&&one[one.length-1-end]===two[two.length-1-end])end++;
    const piece=t=>t.slice(begin,t.length-end).join(" ");
    const x=piece(one),y=piece(two);
    if((begin||end)&&x&&y&&x.length<=32&&y.length<=32&&(!/[\d]/.test(x+y)||/^[+\-]?\d/.test(x)&&/^[+\-]?\d/.test(y))&&!/[×÷/^<>=≤≥→]/.test(mine+key)){
      return "같은 부분을 가리면 이 보기의 ‘"+x+"’와 정답의 ‘"+y+"’가 달라요. "+(neg?"문제에서 찾는 예외는 뒤쪽이에요.":"문제 조건에 맞는 쪽은 뒤쪽이에요.");
    }
    if(/→/.test(mine)&&/→/.test(key)){
      const x=mine.split("→").map(t=>t.trim()),y=key.split("→").map(t=>t.trim());
      const j=x.findIndex((t,n)=>t!==y[n]);
      if(j>=0&&y[j])return (j+1)+"번째 단계부터 순서가 달라요. 이 보기는 ‘"+x[j]+"’, 정답은 ‘"+y[j]+"’예요.";
    }
    if(neg)return "출제 기준에서는 이 보기를 예외로 보지 않아요. "+MARK[a+1]+"에서 어떤 조건이 벗어났는지 확인하세요.";
    return "이 문항의 조건에 맞는 쪽은 "+MARK[a+1]+"이에요. 정답 근거와 비교해 보세요.";
  }
  function evidence(it,neg){
    const raw=it.ex||"", opts=it.o.map(tidy), proof=splitEx(raw);
    const bullets=Array.from(raw.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi),m=>tidy(m[1]));
    const head=tidy(raw.split(/<ul|<ol/)[0])||tidy(raw);
    const numbers=opts.map(numberValue),value=numbers[it.a-1];
    const compact=opts.map(norm);
    const fact=proof.find(x=>norm(x).includes(compact[it.a-1])&&x.length>compact[it.a-1].length+4)||proof[0]||head;
    const concise=t=>t.length>240?t.slice(0,238)+"…":t;
    const options=it.o.map((o,i)=>{
      if(i===it.a-1)return concise(head);
      const term=compact[i], others=compact.filter((_,j)=>j!==i);
      const unique=term.length>=2&&!others.some(s=>s.includes(term));
      if(unique){
        const hit=[...bullets,...proof].find(line=>norm(line).includes(term)&&line.length>term.length+4&&!others.some(s=>s.length>=2&&norm(line).includes(s)));
        if(hit)return concise(hit);
      }
      if(bullets.length===3){
        const idx=i<it.a-1?i:i-1, line=bullets[idx];
        const aligned=compact.filter((_,j)=>j!==it.a-1).every((t,j)=>t.length&&norm(bullets[j]).includes(t));
        if(aligned&&line)return concise(line);
      }
      if(value&&numbers.every(n=>n&&n[1]===value[1])&&numbers[i][0]!==value[0]&&value[1].length<12){
        const diff=+(numbers[i][0]-value[0]).toPrecision(8);
        return `이 값은 풀이의 기준값 ${opts[it.a-1]}보다 ${Math.abs(diff)}${value[1]} ${diff>0?"커요":"작아요"}.`;
      }
      const detail=optionFact(opts[i])||knownTerm(opts[i]);
      if(detail)return detail;
      const words=opts[i].match(/[가-힣a-zA-Z0-9]{2,}/g)||[];
      for(const w of words.map(w=>w.replace(/(에서|으로|하는|하다|을|를|의|와|과|이|가|는|은)$/,"")).sort((a,b)=>b.length-a.length)){
        if(w.length<3||others.some(s=>s.includes(norm(w)))||/있다|한다|않는|경우|없다/.test(w))continue;
        const hit=proof.find(p=>p.includes(w)&&p.length>8);
        if(hit)return concise(hit);
      }
      const match=opts[i].match(/(-?\d+(?:\.\d+)?)\s*(시간|개월|년|명|일|회|mm|kg|초|분|%|℃|톤|m|V|A|W|Pa)(?![a-zA-Z])/);
      const correct=match&&fact.match(new RegExp("(-?\\d+(?:\\.\\d+)?)\\s*"+match[2]+"(?![a-zA-Z])","g"));
      if(match&&correct?.length===1&&correct[0].replace(/\s/g,"")!==match[0].replace(/\s/g,"")&&!neg&&opts[it.a-1].includes(correct[0])){
        return `이 보기의 수치는 ${match[0]}예요. 해설에서 쓰는 ${correct[0]}와 대조하세요.`;
      }
      return contrast(opts,i,it.a-1,neg);
    });
    return {options,head};
  }
  function optionFact(t){
    const k=norm(t).replace(/용접법$|용접$/,"");
    return Object.hasOwn(gloss,k)?gloss[k]:"";
  }
  const gloss={
  "안전보건관리책임자": "사업장 전체의 예방계획·규정·안전보건교육·구매 적격성 확인 등을 총괄하는 역할이에요.",
  "관리감독자": "생산 업무와 소속 근로자를 직접 지휘하면서 보호구 점검과 착용 지도를 하는 역할이에요.",
  "안전관리자": "사업장의 안전 기술 분야를 보좌하고 관리감독자에게 조언하는 역할이에요.",
  "보건관리자": "보건 기술을 보좌하고 환기설비와 작업환경 개선 등에 조언하는 역할이에요.",
  "도수율": "근로시간 100만 시간당 재해 건수를 나타내요. 손실일수는 계산에 쓰지 않아요.",
  "강도율": "총근로시간 1,000시간당 근로손실일수를 표시해 재해의 심한 정도를 봐요.",
  "연천인율": "근로자 1,000명당 1년에 발생한 재해자 수를 나타내요. 분모는 사람 수예요.",
  "하인리히": "고전 도미노 이론은 유전·사회 환경에서 출발하고, 1대 29대 300은 재해의 심각도별 비율이에요.",
  "버드": "손실원인 연쇄는 관리 부족, 기본원인, 직접원인, 사고, 손실로 이어져요.",
  "안전대": "높은 곳에서 사람의 추락을 방지하거나 추락 시 피해를 줄이는 보호구예요.",
  "안전모": "머리에 대한 낙하·비래 등의 위험을 줄이기 위한 보호구예요. 종류별 방호 범위가 달라요.",
  "방진마스크": "분진 등 입자상 물질이 호흡기로 들어오는 것을 줄여요. 가스용 정화통이나 산소 공급 기능과 구분해요.",
  "방독마스크": "정화통으로 해당 유해가스를 제거해요. 산소를 공급하는 장비는 아니에요.",
  "파레토도": "원인을 건수 등의 큰 순서로 나열해 먼저 개선할 항목을 찾아요.",
  "특성요인도": "한 가지 결과에 영향을 주는 여러 원인을 물고기 뼈처럼 가지로 나눠요.",
  "산점도": "두 변수 사이의 관계를 좌표 위 점으로 확인해요.",
  "히스토그램": "수치 자료를 구간으로 나누고 각 구간의 빈도를 막대로 그려 분포를 확인해요.",
  "fta": "정상사상을 먼저 놓고 그 원인을 논리 게이트로 거슬러 내려가는 연역적 분석이에요.",
  "eta": "초기사건부터 방호기능의 성공과 실패에 따라 결과가 어떻게 달라지는지 따라가요.",
  "fmea": "부품별 고장 형태를 가정하고 그 영향이 상위 시스템에 어떻게 퍼지는지 봐요.",
  "hazop": "가이드워드를 써서 설계 의도에서 벗어나는 공정 상태와 그 영향을 살펴요.",
  "ojt": "실제 현장에서 일을 수행하면서 직접 지도받는 교육이에요.",
  "offjt": "일상 작업에서 벗어나 강의실이나 훈련시설 등에서 받는 교육이에요.",
  "접촉점": "회전하는 부위와 고정된 부분 사이 등 접촉이 일어나는 위치를 보세요.",
  "협착점": "왕복운동 부분과 고정 부분 사이처럼 간격이 좁아져 신체가 끼는 곳이에요.",
  "끼임점": "회전부와 고정부 사이의 간격이 좁아지며 끼임이 생기는 곳이에요.",
  "물림점": "서로 반대 방향으로 회전하는 두 롤러 사이처럼 안으로 물려 들어가는 곳이에요.",
  "접선물림점": "벨트가 풀리로 들어가는 쪽처럼 유연한 부재와 회전체가 만나는 지점이에요.",
  "회전말림점": "회전축에 옷이나 머리카락 등이 감겨 들어가는 위험점이에요.",
  "인화점": "점화원을 가까이 했을 때 순간적으로 불이 붙을 만큼 증기가 발생하는 최저 온도예요.",
  "발화점": "외부 불꽃 없이 스스로 발화할 수 있는 최저 온도예요.",
  "연소점": "한번 붙은 불이 계속 탈 수 있을 만큼 증기가 생기는 온도예요.",
  "tig": "텅스텐 전극은 아크를 만들고, 필요하면 별도의 용가재로 채워요.",
  "미그": "불활성가스가 용융부를 보호하고 와이어 전극 자체가 녹아 들어가요.",
  "mig": "불활성가스를 쓰며 연속 공급되는 금속 전극이 녹아요.",
  "탄산가스아크": "CO₂를 보호가스로 쓰고 와이어 전극이 녹아 용착금속이 돼요.",
  "피복아크": "심선이 녹아 채워지고 피복제가 가스나 슬래그를 만들어 보호해요.",
  "서브머지드아크": "분말 플럭스 밑에서 연속 와이어와 모재 사이에 아크가 생겨요.",
  "일렉트로슬래그": "용융 슬래그의 전기저항열을 이용해 두꺼운 판의 수직 이음을 용접해요.",
  "테르밋": "금속 산화물과 알루미늄의 반응열을 이용하며 레일 이음이 대표 사례예요.",
  "점": "겹친 판을 전극으로 가압하고 저항열로 점 모양의 접합부를 만들어요.",
  "심": "바퀴 모양 전극이 이동하면서 용접점이 이어져 연속적인 이음이 생겨요.",
  "언더컷": "비드 가장자리의 모재가 파이고 충분히 채워지지 않아 홈이 남아요.",
  "오버랩": "용착금속이 모재와 융합하지 못한 채 가장자리 위로 넘쳐 있어요.",
  "슬래그혼입": "응고한 금속 속이나 층 사이에 비금속성 찌꺼기가 갇힌 결함이에요.",
  "기공": "금속이 굳는 동안 가스가 빠져나가지 못해 둥근 빈 공간이 생겨요.",
  "용입불량": "이음 뿌리까지 요구한 깊이로 금속이 녹아 들어가지 못한 상태예요.",
  "융합불량": "모재와 용착금속 또는 용접층 사이가 충분히 녹아 붙지 않은 상태예요.",
  "균열": "금속이 응력 등을 견디지 못해 갈라진 선 모양의 불연속이에요.",
  "스패터": "용접 중 용융금속이 작은 방울로 튀어 비드 주위에 붙어요.",
  "크레이터": "아크가 끝난 지점에 남는 오목한 자국이에요. 끝부분이라는 위치가 단서예요.",
  "정전압특성": "전류가 변해도 단자전압 변화가 작아요. 일정 속도 와이어 송급과 조합해 아크 길이를 조절해요.",
  "정전류특성": "아크 길이가 달라져 전압이 변해도 전류의 변화가 작아요.",
  "인장시험": "시편을 잡아당겨 인장강도와 연신율 등을 살펴요.",
  "굽힘시험": "시편을 휘어 늘어난 표면에서 균열이나 융합 상태를 확인해요.",
  "경도시험": "눌러 자국을 만들 때 생기는 변형에 대한 저항을 주로 봐요.",
  "충격시험": "갑자기 힘을 받을 때 파단까지 흡수한 에너지로 인성을 평가해요.",
  "피로시험": "반복되는 하중 아래에서 파괴될 때까지의 반복 횟수 등을 평가해요.",
  "침투탐상시험": "액체가 스며들 수 있도록 표면에 열린 불연속을 찾아요.",
  "자분탐상시험": "강자성체의 표면이나 표면 가까운 결함에서 새는 자속에 자분이 모여요.",
  "초음파탐상시험": "내부 경계면에서 반사되는 초음파로 결함의 위치나 깊이를 살펴요.",
  "방사선투과시험": "두께와 밀도에 따른 방사선 투과 차이를 영상으로 읽어요.",
  "담금질": "가열한 강을 급랭해 경도를 높이는 열처리예요.",
  "뜨임": "담금질한 강을 변태점 아래에서 다시 가열해 인성과 경도의 균형을 조절해요.",
  "풀림": "서서히 식혀 연화하거나 잔류응력을 줄이는 열처리예요.",
  "불림": "가열 후 공기 중에서 식혀 조직을 균일하고 미세하게 만드는 방법이에요.",
  "황동": "구리와 아연의 합금이에요. 아연의 원소 기호는 Zn이에요.",
  "청동": "전통적인 주석청동은 구리와 주석의 합금이에요. 주석은 Sn이에요.",
  "중심선": "축이나 대칭 중심 위치를 나타내며 보통 가는 1점 쇄선이에요.",
  "외형선": "눈에 보이는 테두리를 굵은 실선으로 표현해요.",
  "숨은선": "정면에서 보이지 않는 안쪽 모서리 등을 파선으로 표현해요.",
  "치수선": "수치와 화살표를 이용해 길이나 각도를 표시하는 가는 실선이에요.",
  "파단선": "길거나 큰 형상을 중간에서 생략했음을 표시해요."
};
  // Short explanations and references are display-only, keyed to the original question.
  function studyNote(it){
    const note=window.CBT_REVIEW_SUPPLEMENT?.[it.id]?.note;
    return note&&isTarget()&&note[0]===sign(it)&&written(it)?note:null;
  }
  function basic(it){
    /* 원래 기본 해설을 그대로 보여 주고, 확인해 보탠 글은 그 아래에 둔다 */
    const more=studyNote(it)?.[1];
    return it.ex+(more?'<span class="more"><b>보충</b> '+escHtml(more)+'</span>':"");
  }
  function reading(it){
    const links=studyNote(it)?.[2];
    if(!links?.length)return "";
    return '<div class="ref">'+links.map(([label,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+escHtml(url)+'">'+escHtml(label)+' ↗</a>').join(" ")+'</div>';
  }
  function summaryHtml(summary){
    return summary.split("\n").filter(Boolean).map((line,i)=>i?'<p class="basis"><b>기억할 점</b> '+escHtml(line.replace(/^기억할 점은\s+/,""))+'</p>':"<p>"+escHtml(line)+"</p>").join("");
  }
  function checkAgain(it){
    const extra=window.CBT_REVIEW_SUPPLEMENT?.[it.id];
    const pair=extra?.sign===sign(it)?extra.check:null;
    if(!pair)return "";
    return `<details class="quiz"><summary>확인 문제 · ${escHtml(pair[0])}</summary><p>${escHtml(pair[1])}</p></details>`;
  }
  function link(text,path){return `<a target="_blank" rel="noopener noreferrer" href="https://www.law.go.kr/법령/${path}">${text} ↗</a>`}
  const tableRefs={"92":["안전보건규칙 별표 7 · 화학설비와 부속설비","https://law.go.kr/flDownload.do?bylClsCd=110201&flSeq=134735185&gubun=#page=1"],"98":["안전보건규칙 별표 1 · 위험물질의 종류","https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=55235745&gubun=#page=2"],"109":["안전보건규칙 별표 11 · 굴착면의 기울기","https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=154464355&gubun=#page=1"],"117":["산업안전보건관리비 사용기준 별표 3","https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flNm=%5B%EB%B3%84%ED%91%9C+3%5D+%EA%B3%B5%EC%82%AC%EC%A7%84%EC%B2%99%EC%97%90+%EB%94%B0%EB%A5%B8+%EC%82%B0%EC%97%85%EC%95%88%EC%A0%84%EB%B3%B4%EA%B1%B4%EA%B4%80%EB%A6%AC%EB%B9%84+%EC%82%AC%EC%9A%A9%EA%B8%B0%EC%A4%80&flSeq=133596543#page=1"],"118":["철골공사표준안전작업지침 제5조 · 앵커 볼트의 매립","https://www.law.go.kr/행정규칙/철골공사표준안전작업지침"]};
  function refs(it){
    if(it.rid==="2026-03-01"&&written(it)&&tableRefs[it.n]){
      const [label,url]=tableRefs[it.n];
      return `<div class="ref"><a target="_blank" rel="noopener noreferrer" href="${escHtml(url)}">${escHtml(label)} ↗</a></div>`;
    }
    if(it.id==="2026-05-02:110"&&written(it))return '<div class="ref"><a href="https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000268994&amp;chrClsCd=010202" target="_blank" rel="noopener noreferrer">콘크리트공사 표준안전 작업지침 제15조 ↗</a></div>';
    const articles=it.rid==="2026-03-01"?{"3":["령18","령22"],"4":["법90","칙121"],"6":["칙26"],"9":["칙26"],"20":["칙26"],"31":["법36"],"46":["규191","규192"],"47":["규180"],"49":["규512"],"50":["규181"],"51":["규86"],"56":["규122"],"57":["규117"],"59":["규35"],"66":["규306"],"70":["규306"],"71":["규304"],"74":["규301"],"96":["규273"],"100":["규261"],"103":["규69"],"104":["규186"],"105":["규377"],"106":["규331조의3"],"107":["규332","규332조의2"],"110":["규339","규340"],"111":["규332"],"113":["규142"],"114":["규98"],"115":["규14"],"116":["규663","규666"]}:{"43":["규122"],"44":["규122"],"46":["규119"],"51":["규92"],"52":["규122"],"54":["규104","규92"],"58":["령74","령77"],"59":["칙126"],"60":["규223","규224"],"69":["규304"],"78":["규302"],"90":["규271"],"97":["령44","칙50"],"98":["칙50"],"99":["법110","법111","법112"],"100":["칙170"],"101":["규132"],"102":["규347"],"103":["규334"],"105":["규43"],"106":["규350"],"111":["규166","규63"],"114":["규332조의2"],"116":["규23"],"117":["칙42"],"118":["규38","규39","규171","규98"],"119":["법67"]};
    if(["2026-03-01","2026-05-02"].includes(it.rid)&&written(it)&&articles[it.n]){
      const names={규:["안전보건규칙","산업안전보건기준에관한규칙"],법:["법","산업안전보건법"],령:["시행령","산업안전보건법시행령"],칙:["시행규칙","산업안전보건법시행규칙"]};
      return '<div class="ref">'+articles[it.n].map(key=>{
        const [label,law]=names[key[0]],article="제"+key.slice(1)+(key.includes("조")?"":"조");
        return link(label+" "+article,law+"/"+article);
      }).join(" ")+'</div>';
    }
    if(it.id==="2026-05-02:40"&&written(it))return `<div class="ref">${link("안전보건규칙 제657조 · 유해요인 조사","산업안전보건기준에관한규칙/제657조")}</div>`;
    if(it.id==="2026-05-02:17"&&written(it))return `<details class="quiz"><summary>확인 문제 · 반장이 작업 전에 팀원의 안전모 턱끈을 확인한다면?</summary><p>관리감독자의 현장 점검·착용 지도예요. 안전모를 구입하면서 적격품인지 확인하는 업무를 총괄하면 안전보건관리책임자예요.</p></details><div class="ref">같은 제15조여도 법과 시행령은 달라요.<br>${link("법 제15조 · 책임자","산업안전보건법/제15조")}${link("법 제16조 · 관리감독자","산업안전보건법/제16조")}${link("시행령 제15조 · 구체적 업무","산업안전보건법시행령/제15조")}</div>`;
    return "";
  }
  // Only show a registered example while both question signatures still match.
  function otherExams(it){
    const group=window.CBT_REVIEW_SUPPLEMENT?.[it.id]?.related;
    if(!group || group[0]!==sign(it))return "";
    const rows=group.slice(1).map(([id,stamp,prompt,answer])=>{
      const item=Q[id];
      if(!item || item.rid===it.rid || sign(item)!==stamp)return "";
      const label=escHtml(item.rlabel+" "+item.n+"번");
      return `<div class="choice"><div class="ref" style="margin-top:0"><a href="?review=${encodeURIComponent(item.rid)}:${item.n}" target="_blank" rel="noopener noreferrer">${label} · 원문 보기 ↗</a></div>${escHtml(prompt||tidy(item.q))}<details><summary>${plainNeg.test(tidy(item.q))?"이 문제에서 고를 보기 · 틀린 내용 또는 제외 대상":"이 문제에서 고를 보기"}</summary><p>${escHtml(answer||MARK[item.a]+" "+tidy(item.o[item.a-1]))}</p></details></div>`;
    }).join("");
    return rows?'<h4>다른 회차에서는 이렇게 나왔어요</h4>'+rows:"";
  }
  function hazardStudy(it){
    if(!["2026-05-02:29","2026-03-01:32","2025-03-01:37","2024-05-02:31","2024-05-02:27","2023-03-01:34"].includes(it.id))return "";
    return `<h4>자동문으로 구별하는 위험분석 네 가지</h4>
    <p><b>PHA · 예비위험분석</b><br><small>Preliminary Hazard Analysis</small><br>“자동문을 만들면 어디서 사람이 다칠까?” 구상 단계에서 끼임과 충돌을 먼저 찾고, 어떤 위험이 더 큰지 가려요. 이때부터 끼임 방지를 설계 조건에 넣을 수 있어요.</p>
    <p><b>FHA · 결함위험분석</b><br><small>Fault Hazard Analysis</small><br>“사람을 감지하는 센서가 고장 나면?” 센서처럼 전체 장치의 일부분을 서브시스템이라고 해요. 그 부분의 결함이 사람이 있는데도 문이 닫히는 사고로 어떻게 이어질지 따져요.</p>
    <p><b>SHA · 시스템위험분석</b><br><small>System Hazard Analysis</small><br>“센서와 제어기는 각각 정상인데 둘을 연결하니 문이 닫힌다면?” 센서가 신호를 보내는 시간보다 제어기가 읽는 간격이 길면 신호를 놓칠 수 있어요. 이렇게 장치 사이의 연결까지 포함해 전체를 살펴봐요.</p>
    <p><b>O&amp;SHA · 운용 및 지원 위험분석</b><br><small>Operating and Support Hazard Analysis</small><br>“정비사가 문을 점검할 때 누군가 작동시키면?” 운전·청소·정비처럼 사람이 하는 작업과 절차에서 생기는 위험을 찾아요. 운용위험분석(OHA)보다 지원 작업까지 명시한 이름이에요.</p>
    <p><b>그림 읽는 요령</b> 구상과 최초는 PHA, 하위 장치의 결함은 FHA, 장치 간 상호작용은 SHA, 작업 절차는 O&amp;SHA로 구분해요. 분석 시기는 겹칠 수 있어요. 이 그림의 ②~④에 나머지 기법이 하나씩 대응한다고 외울 필요는 없어요.</p>`;
  }
  function html(id,mine){
    const it=Q[id];
    if(!it||!isTarget())return "";
    const now=state(it.rid);
    if(now!=="ok")return `<section class="reasonNote" data-wait="${id}" data-mine="${Number(mine)||0}"><div class="eyebrow">개념 다시 보기 · ${it.rlabel} ${it.n}번</div>${now==="no"?'<p>상세해설을 받지 못했어요. 인터넷 연결을 확인해 주세요.</p><button type="button" class="btn quiet" style="margin-top:8px" data-again>다시 받기</button>':"<p>상세해설을 불러오고 있어요.</p>"}</section>`;
    const row=written(it),neg=plainNeg.test(tidy(it.q)),u=row?null:lesson(it);
    const base=row?null:evidence(it,neg);
    const why=row?row.slice(2,6):base.options;
    const focus=tidy(it.ex.match(/<b>(.*?)<\/b>/)?.[1]);
    const title=row?.[1]||u?.title||(focus&&focus.length<=34?focus:"이 문제의 판단 근거");
    const summary=row?.[6]||u?.summary||"";
    const help=neg?"‘틀린 것’이나 ‘해당하지 않는 것’을 찾는 문제예요. 기준에 맞는 내용이면 답에서 제외해요.":"문제에서 요구한 조건을 먼저 확인하고, 각 보기가 그 조건을 충족하는지 비교하세요.";
    const wrong=mine&&mine!==it.a&&mine>=1&&mine<=4;
    const clue=!row?'<p class="basis"><b>정답 근거</b> '+escHtml(base.head)+'</p>':"";
    const note=wrong?why[mine-1]:help;
    const cards=it.o.map((o,i)=>{
      const n=i+1,selected=n===mine,right=n===it.a;
      const label=right?(selected?"내 답 · 정답":"정답"):(selected?"내 답 · 오답":"제외");
      return `<div class="choice${right?" isKey":selected?" isMine":""}"><span class="optionWords"><span class="sign">${MARK[n]}</span><span class="badge">${label}</span>${reviewText(id,o)}</span><span class="why">${escHtml(right&&!row&&why[i]===base.head?(neg?"이 보기가 문제에서 찾는 예외에 해당해요.":"문제 조건에 맞는 내용이에요."):why[i])}</span></div>`;
    }).join("");
    const diagram=u?.ask&&typeof Basics!=="undefined"&&Basics.printFig?Basics.printFig(u):"";
    const lessonDetails=u?.example?`<p><b>예시</b> ${escHtml(u.example)}</p>`:u?.points?.length?`<p>${u.points.slice(0,3).join("<br>")}</p>`:"";
    const check=u?.ask?`<details class="quiz"><summary>스스로 확인하기 · ${escHtml(u.ask)}</summary><p><b>${escHtml(u.yes)}</b> ${escHtml(u.why)}</p></details>`:"";
    return `<section class="reasonNote" aria-label="개념 다시 보기"><div class="eyebrow">개념 다시 보기 · ${it.rlabel} ${it.n}번 · 정답 ${MARK[it.a]}</div><h3>${escHtml(title)}</h3>${summaryHtml(summary)}${hazardStudy(it)}${diagram}${lessonDetails}${clue}<div class="think"><strong>${wrong?`내 선택 ${MARK[mine]} · 왜 틀렸을까요?`:neg?"예외를 찾는 문제예요":"풀이 기준"}</strong>${escHtml(note)}${wrong&&neg?`<br><b>주의</b> ${help}`:""}</div><h4>보기별 해설</h4>${cards}${otherExams(it)}${row?checkAgain(it):""}${refs(it)}${reading(it)}${check}${row?"":'<span class="ref">기출 기본 해설을 바탕으로 정리한 비교입니다. 보기별 세부 근거가 부족한 경우 정답의 근거를 함께 표시해요.</span>'}</section>`;
  }
  // Preserve the bank and grading signatures. Only repair known display errors in the review.
  function reviewText(id,source){
    if(id==="2026-03-01:63")return source.replaceAll("≤ft(","(");
    if(id==="2026-03-01:50")return source.replace("제179조에 따라 지게차에는 백레스트","제181조에 따라 지게차에는 백레스트");
    if(id==="2026-03-01:98")return source.replace("산업안전보건법 시행령 별표1(유해·위험물질)","산업안전보건기준에 관한 규칙 별표 1(위험물질의 종류)");
    return source;
  }
  function sample(){
    const m=/^\?review=([a-z0-9-]+):(\d+)$/.exec(location.search);
    if(!m||!isTarget())return;
    const id=m[1]+":"+m[2],it=Q[id];
    if(!it)return;
    prepare(it.rid);
    const box=document.createElement("dialog");
    box.id="reviewSample";
    box.innerHTML=`<div class="sampleTop"><b>해설 미리보기 · ${it.rlabel} ${it.n}번</b><button type="button" class="btn quiet">닫기</button></div><div class="questionPair"><div class="sampleQuestion"><h2>${it.q}</h2>${it.fig||""}${it.o.map((o,i)=>`<p>${MARK[i+1]} ${reviewText(id,o)}</p>`).join("")}<div class="verdict ok"><b>정답 ${MARK[it.a]}</b><p data-basic="${id}">${reviewText(id,basic(it))}</p></div></div>${html(id,0)}</div>`;
    box.querySelector("button").onclick=()=>box.close();
    box.addEventListener("close",()=>{box.remove();history.replaceState(null,"",location.pathname+location.hash)});
    document.body.appendChild(box);box.showModal();
  }
  return {html,sample,isTarget,sign,written,basic,prepare,load};
})();