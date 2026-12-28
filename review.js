const Review = (function buildReview(){
  const isTarget=()=>typeof CUR_KEY==="undefined"||CUR_KEY==="weld_co2"||CUR_KEY==="weld_arc";
  const tidy=s=>String(s||"").replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,"($1)÷($2)").replace(/<sup>/g,"^").replace(/<br\s*\/?>|<\/li>/gi," ").replace(/<[^>]*>/g,"").replaceAll("&nbsp;"," ").replaceAll("&lt;","<").replaceAll("&gt;",">").replaceAll("&amp;","&").replace(/\s+/g," ").trim();
  const norm=s=>tidy(s).toLowerCase().replace(/[^\da-z가-힣]/g,"");
  const plainNeg=/아닌\s*(것|내용|항목|경우|방법|이유|사항|기호|법|재료|종류|요인|뜻|대상)|않[은는]\s*(것|내용|항목|경우|사항|방법|대상)|틀린|틀리게|부적절한|부적당한|단점이\s*아닌|잘\s*못|(?:거리|관계|관련[성도]?)[가이]?\s*(?:가장\s*)?(?:먼|적은|작은|없는)|관련[성이 ]*가?\s*가장\s*(작|적)|해당[^\s]*\s*않|볼\s*수\s*없|옳지\s*못/;
  const splitEx=s=>s.split(/<br\s*\/?>|<\/li>|(?<=[다요음임됨])\.\s+|(?=[①②③④])/).map(tidy).filter(t=>t.length>3);
  const sign=(it)=> (it.q+"|"+it.o.join("|")+"|"+it.a).split("").reduce((a,b)=>Math.imul(a^b.charCodeAt(0),16777619),2166136261)>>>0;
  function written(it){
    const row=window.CBT_REASONS?.[it.id];
    return row&&row.length>=6&&row[0]===sign(it)?row:null;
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
  const quickChecks={
    "2026-03-01:1": ["연근로시간이 150만 시간이고 도수율이 10이면?","100만 시간의 1.5배이므로 10×1.5=15건이에요."],
    "2026-03-01:3": ["용접 흄을 빨아들이는 국소배기장치 점검은 누구의 업무일까요?","보건관리자 업무에 명시돼요. 공기 중 유해인자에 대한 노출을 줄이는 설비예요."],
    "2026-03-01:17": ["하인리히 비율에서 다친 사고만 모두 더하면?","중상·사망 1과 경상 29를 합해 30건이에요. 무상해사고까지 더하면 330건이에요."],
    "2026-05-02:8": ["재해 건수는 같은데 한 명의 휴업기간이 길어지면 변하는 지표는?","총근로시간이 같다면 강도율이 커져요. 도수율은 건수, 강도율은 잃은 근로일수를 보기 때문이에요."],
    "2026-05-02:11": ["매월 정해진 날이 아닌, 기계를 새로 설치한 직후에 하는 점검은?","새로 설치한 사건을 계기로 하는 특별점검이에요. 월별로 날짜가 미리 정해져 있으면 정기점검이에요."],
    "2026-05-02:22": ["작업자가 버튼을 잘못 누를 확률을 수치로 구한다면?","사람의 오류 확률을 다루는 THERP예요. 버튼 자체의 고장 형태와 영향을 분석한다면 FMEA에 가까워요."],
    "2026-05-02:23": ["같은 확률의 선택지가 4개에서 8개로 늘면 정보량은?","2비트에서 3비트로 1비트 늘어요. 똑같이 두 묶음으로 나누는 질문을 한 번 더 해야 해요."],
    "2026-05-02:26": ["완성품 추락이라는 사고를 맨 위에 놓고 원인을 내려가며 찾는다면?","결과에서 원인으로 내려가는 결함수분석(FTA)이에요. 처음 일어난 사건 이후의 경로를 따라가는 사건수분석과 방향이 달라요."],
    "2026-05-02:30": ["시각 1도는 몇 분일까요?","60분이에요. 시각 30분이면 0.5도예요. 시간 30분을 뜻하지 않아요."],
    "2026-05-02:35": ["정해진 시간까지 정상일 확률이 0.92이면 그전에 고장 날 확률은?","1−0.92=0.08, 즉 8%예요. 그 시점에 정상과 고장 두 상태만 있다고 보는 문제예요."],
    "2026-05-02:41": ["빈 훅이 너무 높이 올라갈 때도 과부하방지장치가 핵심일까요?","이때 문제는 하중보다 위치예요. 권과방지장치가 지나치게 감아 올리는 동작을 제한해요."],
    "2026-05-02:43": ["작업 시작 전에 새 숫돌로 갈아 끼웠다면 1분일까요, 3분일까요?","교체 후 시험운전 기준인 3분 이상을 적용해요. 평소 작업 시작 전 기준과 구별하세요."],
    "2026-05-02:48": ["같은 표기법에서 6×37의 37은 무엇일까요?","한 스트랜드를 이룬 소선 수예요. 앞의 6은 스트랜드 수예요."],
    "2026-05-02:50": ["설치 볼트 지름이 16 mm라면 지침에서 제시한 T홈 안길이는?","16×2=32 mm 이상이에요. ‘직경 이하’가 왜 틀린지 숫자로 확인할 수 있어요."],
    "2026-05-02:54": ["금형 수리가 제104조에 없으면 정지 조치도 필요 없을까요?","아니요. 해당 조문에 열거된 명칭과 수리 중 위험에 따른 정지·재기동 방지 의무는 별도로 봐요."],
    "2026-05-02:59": ["공정안전보고서 확인을 받은 압력용기의 첫 검사 이후 주기는?","4년마다예요. 일반 압력용기의 이후 주기인 2년과 구분하세요."],
    "2026-05-02:61": ["한 발과 다른 발이 닿은 두 지점 사이의 전압은?","보폭전압이에요. 손으로 외함을 잡았을 때 손과 발 사이가 접촉전압이에요."],
    "2026-05-02:64": ["저항과 시간이 같고 전류만 두 배라면 계산 에너지는?","네 배예요. W=I²Rt에서 전류만 제곱으로 들어가요."],
    "2026-05-02:66": ["정상 운전 중 가끔 폭발성 분위기가 생길 수 있다면?","1종이에요. 오래 또는 자주 존재하면 0종, 정상 운전 중 가능성이 낮고 생겨도 짧다면 2종이에요."],
    "2026-05-02:77": ["시험 후 영구신장률이 20%면 기준을 만족할까요?","15%를 넘으므로 이 항목은 불합격이에요. 당기는 중의 신장률과 방향이 달라요."],
    "2026-05-02:79": ["중성선과 보호도체의 기능을 전 구간에서 하나로 합친 계통은?","TN-C예요. 겸용 도체 이름은 PEN이고 두 기능을 따로 두면 TN-S예요."],
    "2026-05-02:81": ["관 모양의 반응기에 원료를 계속 넣고 제품을 계속 빼면?","구조는 관형식, 조작방식은 연속식이에요. 분류 기준이 달라 두 이름을 함께 쓸 수 있어요."],
    "2026-05-02:82": ["표에서 메탄이 가연성분 중 차지하는 비율은?","공기를 뺀 조성의 합이 4이므로 2.5÷4×100=62.5%예요. 원래 혼합물 전체에서의 2.5%와 달라요."],
    "2026-05-02:89": ["시험에서 상한 12%, 하한 3%를 주면 위험도는?","폭은 12−3=9이고 하한 3으로 나눠 3이에요. 상한을 바로 나누면 4가 되는 실수를 해요."],
    "2026-05-02:90": ["저장탱크와 단위공정설비 사이는 일반 기준으로 10 m일까요?","원칙적으로 탱크 바깥 면에서 20 m 이상이에요. 10 m는 서로 다른 단위공정시설 사이의 일반 기준이에요."],
    "2026-05-02:97": ["설비 보수계획은 공정안전보고서에 들어갈까요?","들어가요. 세부 분류는 안전운전계획이에요. 다음 문항에서 공정안전자료에 해당하는지 물으면 답이 달라져요."],
    "2026-05-02:98": ["공정도면과 점검 주기표 중 공정안전자료에 가까운 것은?","공정도면이에요. 점검과 보수 방법·시기를 계획하는 문서는 안전운전계획에 속해요."],
    "2026-05-02:99": ["제품을 다른 사업장에 넘길 때 받는 쪽에 자료를 전달하는 것은 제출일까요?","제공이에요. 고용노동부장관에게 내는 제출과 구분하면 두 의무의 주체도 보입니다."],
    "2026-05-02:102": ["부재가 휘지 않았지만 원래 자리에서 밀려났다면?","위치가 달라진 변위예요. 모양의 변화인 변형이 없더라도 점검할 대상이에요."],
    "2026-05-02:106": ["터널의 가스 표시 계기는 정상인데 경보음이 나지 않아도 될까요?","안 돼요. 계기의 이상 유무 외에도 검지부와 경보장치 작동 상태를 각각 확인해야 해요."],
    "2026-05-02:111": ["공칭지름 20 mm인 로프에서 지름이 1.4 mm 줄었다면 7%를 초과할까요?","정확히 7%이므로 ‘초과’에는 해당하지 않아요. 이 계산만으로 사용 가능 여부를 판단할 수는 없어요."],
    "2026-05-02:114": ["3개 이상 연결 금지라면 정확히 3개를 이어도 될까요?","안 돼요. ‘이상’은 경계인 3을 포함해요. 두 개를 이을 때도 별도의 연결 요건이 있어요."],
    "2026-05-02:116": ["가설통로의 경사가 20°라면 미끄럼 방지가 필요할까요?","네. 30°를 넘지 않지만 15°를 초과하므로 미끄러지지 않는 구조가 필요해요."],
    "2026-05-02:119": ["기본안전보건대장을 받아 설계안전보건대장을 작성할 사람은?","설계자예요. 발주자는 기본대장을 제공하고, 작성된 설계대장을 확인해 다음 단계로 넘겨요."],
    "2026-05-02:120": ["총공사금액이 3천만 원이라면 이 고시의 금액 기준에 들어갈까요?","2천만 원 이상이므로 들어가요. 4천만 원이라는 오답을 적용하면 이 사례를 놓쳐요."]
  };
  function checkAgain(it){
    const pair=quickChecks[it.id];
    if(!pair)return "";
    return `<details class="quiz"><summary>확인 문제 · ${escHtml(pair[0])}</summary><p>${escHtml(pair[1])}</p></details>`;
  }
  function link(text,path){return `<a target="_blank" rel="noopener noreferrer" href="https://www.law.go.kr/법령/${path}">${text} ↗</a>`}
  function refs(it){
    if(it.id==="2026-05-02:110"&&written(it))return '<div class="ref"><a href="https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000268994&amp;chrClsCd=010202" target="_blank" rel="noopener noreferrer">콘크리트공사 표준안전 작업지침 제15조 ↗</a></div>';
    const articles=it.rid==="2026-03-01"?{"3":["령18","령22"],"4":["법90","칙121"],"6":["칙26"],"9":["칙26"],"20":["칙26"]}:{"43":["규122"],"44":["규122"],"46":["규119"],"51":["규92"],"52":["규122"],"54":["규104","규92"],"58":["령74","령77"],"59":["칙126"],"60":["규223","규224"],"69":["규304"],"78":["규302"],"90":["규271"],"97":["령44","칙50"],"98":["칙50"],"99":["법110","법111","법112"],"100":["칙170"],"101":["규132"],"102":["규347"],"103":["규334"],"105":["규43"],"106":["규350"],"111":["규166","규63"],"114":["규332조의2"],"116":["규23"],"117":["칙42"],"118":["규38","규39","규171","규98"],"119":["법67"]};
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
  const relatedExamples={"2026-05-02:29":[3890102894,["2026-03-01:32",3328428855,"그림을 빼고 ‘설계·가동 전 구상 단계’라고 물었어요.","예비위험분석(PHA)"],["2025-03-01:37",4233978935,"PHA·FHA·SHA·OHA 중 언제 가장 먼저 적용할까요?","가장 먼저 하는 분석은 PHA예요."],["2024-05-02:31",3949585191,"같은 수명주기 그림에서 ‘서브시스템 분석’으로 단서를 바꿨어요.","결함위험분석(FHA)"],["2017-03-05:32",3111000516,"저장·이동·운용 중 수행하는 활동에 초점을 맞추면 어떤 분석일까요?","보기에서는 운용위험분석(OHA)이에요. 정비 등 지원 업무까지 포함하는 O&SHA와 비교하세요."]],
    "2026-03-01:32":[3328428855,["2026-05-02:29",3890102894,"‘구상 단계’를 글 대신 사이클 화살표로 보여 준 문제예요.","시스템 구상에서 시작하는 ①이 PHA예요."],["2024-05-02:31",3949585191,"분석 대상이 서브시스템의 결함이라면?","FHA를 골라요."]],
    "2026-03-01:21":[1444814916,["2026-05-02:25",1878947501]],
    "2026-03-01:22":[1490055665,["2023-08-03:23",2649306904]],
    "2026-03-01:23":[2310321956,["2020-09-26:36",1282161058]],
    "2026-03-01:24":[573370514,["2025-03-01:34",1832658255]],
    "2026-03-01:25":[3110946242,["2017-03-05:27",4218853540]],
    "2026-03-01:26":[1497431753,["2011-03-20:29",2104052479]],
    "2026-03-01:27":[2123205438,["2023-05-02:39",3442382699]],
    "2026-03-01:28":[446962634,["2020-08-22:37",1540580226]],
    "2026-03-01:29":[3173178484,["2020-09-26:21",3093455559]],
    "2026-03-01:30":[1602573204,["2025-05-02:35",1458938368]],
    "2026-03-01:31":[2591802993,["2026-05-02:20",3430067967]],
    "2026-03-01:33":[2730289019,["2022-04-24:56",2854705234]],
    "2026-03-01:34":[3822690660,["2018-08-19:27",2270915846]],
    "2026-03-01:35":[1399567707,["2019-08-04:38",947912599]],
    "2026-03-01:36":[351352396,["2026-05-02:40",1777399470]],
    "2026-03-01:37":[3655114651,["2024-03-01:24",2641274024]],
    "2026-03-01:38":[1296187542,["2025-03-01:21",3596570513]],
    "2026-03-01:39":[3764015019,["2026-05-02:33",2839409638]],
    "2026-03-01:40":[3270532374,["2025-05-02:21",178177179]]};
  function otherExams(it){
    const group=relatedExamples[it.id];
    if(!group || group[0]!==sign(it))return "";
    const rows=group.slice(1).map(([id,stamp,prompt,answer])=>{
      const item=Q[id];
      if(!item || item.rid===it.rid || sign(item)!==stamp)return "";
      const label=escHtml(item.rlabel+" "+item.n+"번");
      return `<div class="choice"><div class="ref" style="margin-top:0"><a href="?review=${encodeURIComponent(item.rid)}:${item.n}" target="_blank" rel="noopener noreferrer">${label} · 원문 보기 ↗</a></div>${escHtml(prompt||tidy(item.q))}<details><summary>이 문제에서 고를 보기</summary><p>${escHtml(answer||MARK[item.a]+" "+tidy(item.o[item.a-1]))}</p></details></div>`;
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
      return `<div class="choice${right?" isKey":selected?" isMine":""}"><span class="optionWords"><span class="sign">${MARK[n]}</span><span class="badge">${label}</span>${o}</span><span class="why">${escHtml(right&&!row&&why[i]===base.head?(neg?"이 보기가 문제에서 찾는 예외에 해당해요.":"문제 조건에 맞는 내용이에요."):why[i])}</span></div>`;
    }).join("");
    const diagram=u?.ask&&typeof Basics!=="undefined"&&Basics.printFig?Basics.printFig(u):"";
    const lessonDetails=u?.example?`<p><b>예시</b> ${escHtml(u.example)}</p>`:u?.points?.length?`<p>${u.points.slice(0,3).join("<br>")}</p>`:"";
    const check=u?.ask?`<details class="quiz"><summary>스스로 확인하기 · ${escHtml(u.ask)}</summary><p><b>${escHtml(u.yes)}</b> ${escHtml(u.why)}</p></details>`:"";
    return `<section class="reasonNote" aria-label="개념 다시 보기"><div class="eyebrow">개념 다시 보기 · ${it.rlabel} ${it.n}번 · 정답 ${MARK[it.a]}</div><h3>${escHtml(title)}</h3>${summary?`<p>${escHtml(summary)}</p>`:""}${hazardStudy(it)}${otherExams(it)}${diagram}${lessonDetails}${clue}<div class="think"><strong>${wrong?`내 선택 ${MARK[mine]} · 왜 틀렸을까요?`:neg?"예외를 찾는 문제예요":"풀이 기준"}</strong>${escHtml(note)}${wrong&&neg?`<br><b>주의</b> ${help}`:""}</div><h4>보기별 해설</h4>${cards}${row?checkAgain(it):""}${refs(it)}${check}${row?"":'<span class="ref">기출 기본 해설을 바탕으로 정리한 비교입니다. 보기별 세부 근거가 부족한 경우 정답의 근거를 함께 표시해요.</span>'}</section>`;
  }
  function sample(){
    const m=/^\?review=([a-z0-9-]+):(\d+)$/.exec(location.search);
    if(!m||!isTarget())return;
    const id=m[1]+":"+m[2],it=Q[id];
    if(!it)return;
    const box=document.createElement("dialog");
    box.id="reviewSample";
    box.innerHTML=`<div class="sampleTop"><b>해설 미리보기 · ${it.rlabel} ${it.n}번</b><button type="button" class="btn quiet">닫기</button></div><div class="questionPair"><div class="sampleQuestion"><h2>${it.q}</h2>${it.fig||""}${it.o.map((o,i)=>`<p>${MARK[i+1]} ${o}</p>`).join("")}<div class="verdict ok"><b>정답 ${MARK[it.a]}</b><p>${it.ex}</p></div></div>${html(id,0)}</div>`;
    box.querySelector("button").onclick=()=>box.close();
    box.addEventListener("close",()=>{box.remove();history.replaceState(null,"",location.pathname+location.hash)});
    document.body.appendChild(box);box.showModal();
  }
  return {html,sample,isTarget,sign,written};
})();