// 입문 과정. 진도와 확인 문제는 기존 기출·모의고사 기록에서 분리한다.
const Basics = (() => {
  const rows = [
    ["s101","위험성평가 유해위험요인 위험성 위험요인 위험원","위험한 것과 위험의 크기는 달라요","다칠 수 있게 만드는 원인이 유해·위험요인입니다. 그것 때문에 얼마나 자주, 얼마나 크게 다칠 수 있는지를 함께 살피는 것이 위험성입니다.","통로의 기름은 위험요인입니다. 여기를 하루 200명이 지나고 바로 옆에 계단이 있다면 미끄러질 가능성과 다쳤을 때의 심각성을 함께 살핍니다.","통로 바닥에 고여 있는 기름 자체를 부르는 말은?","유해·위험요인","재해 발생 빈도","기름은 원인이고 빈도는 얼마나 자주 일어났는지를 나타내는 값입니다."],
    ["s102","위험성감소 제거 대체 공학적대책 관리적대책 보호구","어떤 대책부터 검토할까","위험 자체를 없애거나 덜 위험한 것으로 바꿉니다. 남은 위험은 덮개·자동화 등 설비로 줄이고, 절차와 교육을 보완하며 적합한 개인보호구도 사용합니다.","소음 작업을 없애면 제거, 저소음 기계로 바꾸면 대체, 방음벽을 설치하면 공학적 대책, 노출 시간 제한은 관리적 대책, 귀마개는 개인 보호입니다.","위험 구역을 울타리로 막는 방법은?","공학적 대책","교육에 의한 관리적 대책","작업자가 매번 기억하지 않아도 물리적으로 접근을 막는 설비입니다. 한 가지 조치로 끝내지 말고 남은 위험도 확인합니다."],
    ["s103","하인리히 버드 도미노 불안전한행동 불안전한상태","사고와 다친 결과를 분리하기","기계 덮개가 빠진 것은 불안전한 상태, 작동 중 손을 넣은 것은 불안전한 행동입니다. 손이 끼이는 사건과 그 결과인 골절을 구분하면 원인에서 결과로 가는 순서가 보여요.","하인리히 원형 이론에서 행동·상태는 세 번째 단계입니다. 버드는 더 앞의 관리 부족까지 추적해요. 방호장치 점검 절차 자체가 없었다면 관리 측면입니다.","물체가 떨어졌지만 아무도 다치지 않은 경우는?","무상해 사고","사고 자체가 없음","사건은 있었고 피해만 없어요. 하인리히의 1 대 29 대 300은 역사적 경험 비율이지 다음 사고를 예측하는 식은 아닙니다."],
    ["s104","도수율 빈도율 연근로시간 연천인율 재해건수","도수율은 얼마나 자주, 연천인율은 몇 명","도수율은 총근로 100만 시간당 사고 건수입니다. 연천인율은 연평균 근로자 1,000명당 재해자 수예요. 먼저 건수인지 사람 수인지 동그라미 치세요.","100명이 각 2,000시간 근무하고 사고 2건에 3명이 다쳤다면 총 20만 시간입니다. 도수율은 2÷200,000×1,000,000 = 10, 연천인율은 3÷100×1,000 = 30입니다.","총 50만 시간에 사고 4건, 재해자 5명인 곳의 도수율은?","8","10","4건에 100만÷50만을 곱해요. 5명은 이 식의 분자가 아닙니다."],
    ["s105","강도율 근로손실일수 종합재해지수 환산도수율","강도율과 종합재해지수 계산","사고가 드물어도 한 번에 오래 쉬게 되면 피해가 큽니다. 강도율은 1,000시간당 근로손실일수예요. 이미 손실일수라고 주어진 값은 다시 환산하지 않아요.","총 20만 시간에 손실 80일이면 80÷200,000×1,000 = 0.4입니다. 도수율이 10이면 종합재해지수는 √(10×0.4) = 2예요.","총근로시간과 사고 건수가 같은데 손실일수만 두 배라면?","강도율만 두 배가 되고 도수율은 같다","도수율도 두 배가 된다","강도율의 분자는 손실일수이고 도수율의 분자는 사고 건수예요."],
    ["s106","라인형 스태프형 안전관리자 관리감독자 산업안전보건위원회","현장 지휘와 전문 조언 구별하기","라인은 작업 지시가 내려오는 계통이고 스태프는 전문적인 조언을 제공해요. 관리감독자는 소속 작업자를 직접 지휘하며 안전관리자는 안전에 관한 기술적 사항을 보좌·지도·조언해요.","생산반장이 오늘 작업을 배정하면 라인 역할, 전문가가 위험을 분석해 개선안을 전달하면 스태프 역할입니다. 둘을 함께 두면 라인·스태프형이에요.","전문가가 조사 결과와 개선안을 생산 책임자에게 제공한 역할은?","스태프","생산 라인의 직접 명령","전문성과 직접 지휘권은 별개예요. 문제에서 누가 누구에게 무엇을 했는지 먼저 보세요."],
    ["s107","안전보건교육 정기교육 채용시교육 작업내용변경 특별교육 OJT TWI","교육 시간은 교육 종류부터 고르기","처음 고용하면 채용 시 교육, 맡은 일이 달라지면 작업내용 변경 시 교육, 주기적으로 받으면 정기교육입니다. 지정된 유해·위험 작업은 특별교육 조건을 따로 봅니다.","일반 근로자 채용 시 교육에서 감면 등 예외가 없다고 해 봐요. 계약이 2주라면 1주를 넘고 1개월 이하인 구간이므로 최소 4시간입니다. 정기교육의 반기 단위와 구분해요.","계약기간 5일인 기간제근로자의 일반 채용 시 교육 기본 최저 시간은?","1시간","4시간","1주일 이하에 해당합니다. 관리감독자·특별교육·면제 조건은 분리해서 확인하세요."],
    ["s108","안전보건표지 지시표지 경고표지 방독마스크 방진마스크 보호구","금지·경고·지시·안내 구분","금지는 하지 말라는 뜻이고 경고는 위험이 있다는 뜻이에요. 지시는 해야 할 행동을 알려 주고 안내는 비상구나 구호시설 위치를 알려 줍니다.","일반적으로 출입금지는 빨강, 위험 경고는 노랑, 안전모 착용은 파랑, 비상구는 녹색입니다. 색과 함께 도형과 문구도 읽으세요.","보안경을 반드시 쓰라는 표지는?","지시","경고","착용하라는 구체적 행동을 요구합니다. 위험의 존재만 알리는 경고와 구분해요."],
    ["s201","백분위 퍼센타일 극단치 인체측정 조절식","문은 큰 사람, 버튼은 작은 사람 기준","95백분위 키는 같은 집단에서 약 95%가 그 이하라는 뜻이에요. 통과할 공간은 큰 사람, 손이 닿아야 하는 거리는 팔이 짧은 사람 기준이어야 많은 사람이 쓸 수 있어요.","한 치수의 5~95백분위까지 조절할 수 있다면 가운데 약 90%를 포함합니다. 여러 신체 치수를 한꺼번에 적용할 때는 포함 비율이 달라질 수 있습니다.","고정식 비상 버튼까지 허용할 최대 거리는 누구 기준이 유리할까요?","팔이 짧은 사람","팔이 긴 사람","팔이 긴 사람에게만 맞으면 짧은 사람은 닿지 않아요. 도달거리와 여유공간은 반대로 생각하세요."],
    ["s202","양립성 공간양립성 운동양립성 개념양립성 조종장치","버튼 위치와 움직임의 방향","사람이 예상한 방식과 장치가 맞는 정도가 양립성입니다. 위치가 맞으면 공간, 움직임이 맞으면 운동, 배운 의미와 맞으면 개념 양립성이에요.","조리대의 네 화구 모양대로 손잡이를 배열하면 공간, 오른쪽으로 돌릴 때 표시 바늘도 오른쪽이면 운동, 빨간색을 정지로 쓰면 개념 양립성입니다.","왼쪽 기계를 왼쪽 스위치로 켜도록 한 것은?","공간 양립성","운동 양립성","어느 쪽에 배치했는지가 핵심이에요. 돌리거나 밀었을 때의 방향을 묻지 않았습니다."],
    ["s203","C/R비 조종반응비 통제비 표시장치 조작장치","C/R비가 크면 왜 미세 조절이 쉬울까","C는 사람이 움직인 조종량, R은 표시나 장치의 반응량입니다. 둘을 같은 길이 단위로 맞추고 C를 R로 나눠요. 값이 크면 손을 많이 움직여도 출력은 조금만 바뀝니다.","손잡이를 4 cm 움직여 바늘이 5 mm 갔다면 40÷5 = 8입니다. 같은 조종량에서 비가 4로 작아지면 바늘은 10 mm 움직여요.","같은 손 움직임에서 C/R비가 큰 쪽의 출력 변화는?","더 작다","더 크다","출력 R = C÷비입니다. 세밀하게 맞추기 좋지만 크게 이동하는 데는 시간이 더 걸릴 수 있습니다."],
    ["s204","인간과오 생략오류 순서오류 수행오류 휴먼에러 부주의","안 했나, 잘못했나, 순서가 바뀌었나","필요한 검사를 빼면 생략 오류입니다. A 대신 B를 누르면 잘못 수행한 오류, 필요한 행동은 모두 했지만 앞뒤가 바뀌면 순서 오류예요.","정해진 시간보다 늦게 밸브를 닫았으면 시간 오류입니다. 아예 닫지 않은 경우와 구분하려면 행동이 있었는지 먼저 봅니다.","둘 다 했지만 점검보다 가동을 먼저 했다면?","순서 오류","생략 오류","빠진 단계 없이 순서만 뒤바뀌었어요. 예방책은 단계 확인이나 순서를 지키게 하는 설계와 연결합니다."],
    ["s205","직렬 병렬 신뢰도 고장확률","직렬은 모두 성공, 병렬은 모두 실패부터","신뢰도는 정해진 시간 동안 필요한 기능을 수행할 확률입니다. 고장 확률은 1에서 신뢰도를 뺀 값이에요. 서로 독립이라고 가정하고 계산해요.","성공 확률이 0.9와 0.8인 두 부품이 모두 필요하면 0.9×0.8 = 0.72입니다. 하나라도 되면 충분할 때는 둘 다 실패할 확률 0.1×0.2를 빼서 0.98이에요.","각각 0.9인 독립 부품 두 개 중 하나만 정상이면 될 때 신뢰도는?","0.99","0.81","둘 다 실패할 확률이 0.01이라 1에서 뺍니다. 0.81은 둘 다 성공할 때예요."],
    ["s206","고장률 MTTF MTBF MTTR 가용도 보전도","고장까지의 시간과 수리 시간","고장률이 일정한 지수모형에서 시간당 고장률 λ의 역수는 평균 고장시간입니다. 수리 가능한 설비의 평균 운전시간 MTBF와 평균 수리시간 MTTR은 분리해서 읽어요.","평균 90시간 가동 후 수리에 10시간 걸리는 단순 반복 모형이면 가용도는 90÷(90+10) = 0.9예요. 분모는 가동과 수리를 합친 시간입니다.","시간당 고장률이 0.002로 일정한 부품의 평균 고장시간은?","500시간","2,000시간","1÷0.002 = 500입니다. 시간당 수치를 뒤집으니 단위도 시간이 됩니다."],
    ["s207","결함수 FTA 컷셋 최소컷셋 AND게이트 OR게이트 정상사상","FTA에서 정상사상은 맨 위 사건","정상은 여기서 꼭대기라는 뜻입니다. 막고 싶은 사고를 위에 놓고 아래로 원인을 찾아요. AND는 모두 발생, OR는 하나라도 발생하면 위 사건이 생깁니다.","화재 조건이 A 또는 B와 C의 동시 발생이라면 최소 컷셋은 {A}, {B,C}입니다. 이 중 어느 한 묶음만 발생해도 화재 조건을 만족합니다.","독립인 두 원인 확률이 0.1, 0.2일 때 OR의 발생 확률은?","0.28","0.02","둘 다 안 생길 확률 0.9×0.8을 1에서 뺍니다. 0.02는 두 원인이 함께 생기는 AND예요."],
    ["s208","FMEA HAZOP ETA 사건수 가이드워드 위험과운전","분석 기법은 어디에서 출발할까","부품 하나가 어떻게 고장나고 어떤 영향이 퍼지는지 보면 FMEA, 사고 결과부터 거꾸로 추적하면 FTA입니다. 하나의 시작 사건 뒤에 여러 방호수단의 성공·실패를 그리면 ETA예요.","배관의 정상 유량을 기준으로 없음, 많음, 역방향처럼 안내어를 적용해 이탈 원인을 찾는다면 HAZOP입니다. 영어 이름보다 질문의 출발점을 먼저 보세요.","누출 뒤 경보 성공·실패와 차단 성공·실패로 결과가 갈라진다면?","ETA","FTA","이미 일어난 사건에서 미래의 여러 경로로 뻗으므로 사건수분석입니다."],
    ["s209","들기지수 NIOSH RWL RULA REBA OWAS 근골격계","자세를 볼까, 드는 하중을 볼까","RULA는 주로 상지, REBA는 전신 자세를 평가해요. OWAS는 등·팔·다리 자세와 하중을 부호화합니다. 들기 작업에서 주어진 하중과 권고무게한계를 비교하는 값은 들기지수예요.","실제 18 kg, 권고무게한계 RWL이 12 kg이면 LI = 18÷12 = 1.5입니다. 1을 넘었다는 것은 이 모형에서 권고값보다 무겁다는 뜻이에요.","같은 짐인데 RWL이 절반으로 낮아지면 LI는?","2배","절반","권고 한계는 분모예요. 지수는 작업 개선을 위한 평가 지표이며 개인의 안전을 보장하는 값은 아닙니다."],
    ["s301","협착점 끼임점 물림점 접선물림점 회전말림점 절단점 위험점","기계 위험점은 움직이는 부품부터 세기","마주 도는 두 롤러 사이는 물림점, 벨트가 풀리로 들어가는 곳은 접선물림점입니다. 왕복 부품과 고정물 사이의 좁아지는 곳은 협착점, 회전체와 고정물 사이는 끼임점이에요.","프레스 금형 사이는 협착점, 회전축에 옷이 감기면 회전말림점, 톱날 자체가 베는 곳은 절단점입니다. 문제에서 무엇과 무엇 사이인지 찾아보세요.","고정 덮개와 회전하는 연삭숫돌 사이의 틈은?","끼임점","물림점","한쪽이 고정됐어요. 물림점은 두 회전체가 맞물리는 상황입니다."],
    ["s302","연동장치 인터록 풀프루프 페일세이프 본질안전","실수를 막나, 고장 뒤 안전하게 되나","풀프루프는 사람이 실수해도 위험한 조작이 성립하지 않게 해요. 페일세이프는 부품이 고장 났을 때 시스템이 안전한 상태로 가게 설계합니다.","덮개를 닫아야 시동되는 연동장치는 오조작 방지의 예입니다. 전원이 끊기면 스프링 힘으로 제동되는 장치는 전원 상실에 대비했어요.","센서 선이 끊어지는 고장 때 자동 정지하도록 했다면?","페일세이프","작업자 교육","출발점이 부품 고장입니다. 같은 장치도 어떤 상황에 대비했는지에 따라 분류가 달라질 수 있습니다."],
    ["s303","프레스 양수조작 광전자식 안전거리 급정지시간 방호장치","프레스 안전거리에서 초와 밀리초","손이 위험점까지 가기 전에 기계가 멈추려면 거리가 필요해요. 문제에서 손 속도를 1.6 m/s로 주면 1초에 1,600 mm, 1밀리초에 1.6 mm입니다.","감지·응답 30 ms와 정지 120 ms가 별도라면 총 150 ms입니다. 추가 보정이 없는 계산 예에서 1.6×150 = 240 mm입니다. 총시간이 주어지면 중복 합산하지 않아요.","같은 가정에서 총시간 0.2초면 손이 이동하는 거리는?","320 mm","0.32 mm","1.6 m/s×0.2 s = 0.32 m = 320 mm예요. 실제 설치에는 장치별 기준과 보정 조건이 필요합니다."],
    ["s304","연삭기 연삭숫돌 시운전 드릴 선반 밀링","무엇이 회전하는지 보고 위험 찾기","선반은 주로 가공물이, 드릴과 밀링은 공구가 돌아요. 회전부에 옷이나 장갑이 걸리면 손까지 끌려갈 수 있어요. 연삭기는 숫돌이 고속으로 돌아 파손 조각이 튈 위험도 있습니다.","연삭숫돌은 작업 시작 전에는 1분 이상, 교체한 뒤에는 3분 이상 시운전합니다. 새로 장착했다는 조건을 먼저 찾으세요.","숫돌 교체 직후 요구되는 최소 시운전 시간은?","3분","1분","일상 작업 시작과 교체 직후를 구별합니다. 시운전과 덮개·손상 점검은 서로 대체할 수 없어요."],
    ["s305","정비 청소 운전정지 잠금장치 산업용로봇 교시","정지 버튼을 눌러도 남는 위험","기계가 멈춰 보여도 다른 사람이 다시 켜거나 저장된 압력과 중력 때문에 움직일 수 있어요. 정비 중에는 에너지를 격리하고 재기동을 방지하며 안전한 상태를 확인하는 것이 중요합니다.","높이 들어 올려진 장치 아래에선 전기를 꺼도 무게 때문에 내려올 수 있습니다. 잔류 에너지와 낙하 위험에 대한 별도 조치가 필요한 이유입니다.","다른 사람이 실수로 운전 버튼을 누르는 위험에 직접 대응하는 것은?","기동장치 잠금과 작업 표시","작업등만 추가","조명은 눈에 잘 보이게 하지만 기동 자체를 막지 못해요. 작업별 에너지 차단 절차를 따라야 합니다."],
    ["s306","크레인 권과방지 과부하방지 해지장치 와이어로프","크레인 장치 이름을 사고 장면으로 읽기","훅이 계속 올라가 위쪽 장치와 부딪치는 것이 권과입니다. 너무 무거운 짐을 드는 것은 과부하, 걸어 둔 줄이 훅 밖으로 빠지는 것은 이탈이에요.","올라가는 한계를 제어하면 권과방지장치, 허용 하중 초과를 막으면 과부하방지장치, 훅 입구를 닫아 줄이 빠지지 않게 하면 해지장치입니다.","가벼운 짐도 지나치게 감아 올리면 필요한 장치는?","권과방지장치","과부하방지장치","무게가 아니라 올라간 위치가 문제예요. 권과의 권은 감아 올린다는 뜻입니다."],
    ["s307","안전계수 절단하중 달기체인 샤클 로프장력","안전계수에서 무엇을 나눌까","끊어질 때의 힘을 실제 걸리는 최대 힘으로 나눈 비가 안전계수입니다. 양쪽을 모두 kN처럼 같은 단위로 바꿔요. 줄이 기울어져 있으면 화물 무게와 각 줄 장력이 다를 수 있습니다.","절단하중 120 kN, 최대 작용하중 20 kN이면 120÷20 = 6입니다. 반대로 필요한 계수가 5라면 이 식으로 계산한 한계는 120÷5 = 24 kN이에요.","절단하중 100 kN에 최대 장력 25 kN이면 안전계수는?","4","0.25","끊어지는 힘을 분자에 둡니다. 실제 사용 가능 여부는 달기구 종류와 표기된 허용하중 등도 확인합니다."],
    ["s308","보일러 압력용기 안전밸브 화염검출 수위조절","보일러는 압력·물·불을 나눠 보기","물이 가열돼 증기가 생기면 압력이 올라갑니다. 물이 부족하면 열을 가져갈 물이 없어 가열면이 과열될 수 있고, 불이 꺼진 채 연료가 공급되면 미연소 연료가 쌓일 수 있어요.","압력을 배출하는 것은 안전밸브, 수위를 감시하는 것은 수위검출장치, 불이 꺼졌는지 감지하는 것은 화염검출기입니다. 압력제한스위치는 신호로 가열을 멈추도록 해요.","압력 상승 시 유체를 직접 방출하는 장치는?","안전밸브","화염검출기","감지 대상과 작동 결과를 연결하세요. 화염 유무를 확인하는 센서는 증기를 빼지 않습니다."],
    ["s401","감전 통전전류 인체저항 옴의법칙 접촉전압","전압은 같은데 전류가 왜 달라질까","저항은 전류가 흐르기 어려운 정도입니다. 단순 저항 모형에서 전류 A = 전압 V÷저항 Ω입니다. 전압이 같으면 저항이 낮을수록 전류가 커져요.","계산용 회로에서 100 V÷2,000 Ω = 0.05 A = 50 mA입니다. A를 mA로 바꿀 때는 1,000을 곱합니다. 실제 감전은 경로와 시간 등에도 좌우됩니다.","같은 전압에서 저항이 절반으로 줄면 전류는?","2배","절반","저항은 분모예요. 인체 저항은 일정하지 않으며 이 계산으로 접촉이 안전하다고 판단할 수 없습니다."],
    ["s402","누전차단기 접지 과전류차단기 감전방지 절연","접지와 누전차단기의 역할","절연은 전기가 닿지 않도록 분리하고, 보호접지는 고장 때 외함 등에 위험한 전압이 지속되지 않도록 보호장치와 함께 작용합니다. 누전차단기는 전류가 다른 경로로 새는 상황을 검출해 끊어요.","단상 회로에서 나간 전류가 5.00 A인데 돌아온 전류가 4.97 A라면 차이는 0.03 A, 즉 30 mA입니다. 기기 전체 사용전류와 구별하세요.","나가는 전류와 돌아오는 전류의 차이를 감시하는 기능은?","누전 보호","단순 과부하 보호","과부하는 지나치게 큰 사용전류를, 누전 보호는 전류의 불균형을 봅니다. 두 기능이 합쳐진 제품도 있습니다."],
    ["s403","정전기 대전 본딩 접지 방전 점화에너지","정전기는 왜 불꽃을 만들까","두 물질이 접촉했다 떨어질 때 전하가 한쪽에 남을 수 있어요. 전하가 빠져나가기 어려우면 전위차가 커지고 순간적으로 방전할 수 있습니다.","두 금속 설비를 전기적으로 이어 서로 전위차를 줄이는 것이 본딩입니다. 대지와 연결해 전하가 빠져나갈 길을 만드는 것은 접지예요.","두 금속 용기 사이의 전위차를 줄이려고 서로 연결했다면?","본딩","절연 강화","연결해 두 물체의 전위를 맞추는 조치입니다. 절연은 전하가 빠져나가는 것을 오히려 어렵게 할 수 있어요."],
    ["s404","방폭구조 내압방폭 본질안전방폭 압력방폭 폭발위험장소","폭발 분위기의 빈도와 방폭 원리","가스 폭발 분위기가 오래 또는 계속 있으면 0종, 정상 운전 중 가끔 있으면 1종, 정상적으로는 거의 없고 생겨도 짧으면 2종입니다. 분진은 각각 20·21·22종이에요.","내압 d는 내부 폭발이 외부로 전파되지 않게 하고, 압력 p는 보호기체로 유입을 막아요. 본질안전 i는 회로의 에너지를 점화가 어려운 수준으로 제한합니다.","불꽃이나 열의 에너지 자체를 제한하는 구조는?","본질안전방폭","내압방폭","내압은 폭발을 견디고 전파를 억제합니다. 실제 장비는 보호 수준과 가스 분류 등 인증 조건도 맞아야 합니다."],
    ["s405","인화점 발화점 연소점 자연발화 점화원","인화점과 발화점, 불씨가 있었나요","인화점은 정해진 시험에서 액체 증기가 외부 불씨로 순간 불붙을 수 있는 최저 온도입니다. 연소점은 불이 지속되는 조건, 자연발화점은 외부 불씨 없이 스스로 발화하는 조건입니다.","시험에서 작은 불꽃을 가까이 대자 잠깐 번쩍이고 꺼졌다면 인화 현상입니다. 인화점이 낮으면 더 낮은 온도에서도 이런 조건이 생길 수 있어요.","별도의 점화원 없이 스스로 불붙는 온도를 묻는다면?","자연발화점","인화점","외부 불씨가 있는지가 첫 단서입니다. 끓기 시작하는 끓는점과도 구분하세요."],
    ["s406","폭발하한 폭발상한 폭발범위 위험도 연소범위","폭발범위의 폭과 위험도 구별하기","가연성 기체가 공기 중에서 불꽃을 전파할 수 있는 농도 구간의 양 끝을 하한 L과 상한 U라고 합니다. 범위의 폭은 U−L이고 시험의 위험도 지수는 그 폭을 하한으로 나눠요.","가상 물질의 하한 2%, 상한 10%이면 폭은 8%p이고 위험도는 (10−2)÷2 = 4입니다. 상한보다 진해도 공기가 들어오면 위험 구간을 지날 수 있어요.","하한 3%, 상한 15%인 경우 위험도 지수는?","4","12","12는 농도 차의 숫자예요. 하한 3으로 한 번 더 나눕니다. 이 지수만으로 현장 안전을 판단하지 않습니다."],
    ["s407","PSM 공정안전보고서 공정안전자료 안전운전계획 비상조치계획","공정안전보고서의 네 가지 질문","설비가 어떻게 생겼는지는 공정안전자료, 무엇이 잘못될 수 있는지는 공정위험성평가서, 평소 어떻게 관리하는지는 안전운전계획, 사고가 나면 어떻게 대응하는지는 비상조치계획입니다.","배관과 계측기가 연결된 도면 P&ID는 설비를 보여 주므로 공정안전자료입니다. 같은 배관이 새었을 때의 대피 경로는 비상조치계획에 해당해요.","정상 운전 중 지켜야 할 운전 지침과 정비 절차는?","안전운전계획","비상조치계획","평소 운전인지 사고 후 대응인지 보세요. 문서에 설비 이름이 나온다고 모두 공정안전자료는 아닙니다."],
    ["s408","밀폐공간 적정공기 산소결핍 황화수소 일산화탄소","산소 수치 하나만 보면 안 되는 이유","밀폐공간의 적정공기 정의는 여러 조건을 동시에 봅니다. 산소는 18% 이상 23.5% 미만, 이산화탄소는 1.5% 미만, 일산화탄소는 30 ppm 미만, 황화수소는 10 ppm 미만입니다.","산소가 20.9%여도 황화수소가 10 ppm이면 미만 조건을 충족하지 않아요. 냄새나 눈으로 확인할 수 없고 이 수치만으로 출입이 허용되지도 않습니다.","일산화탄소가 정확히 30 ppm이면 해당 조건을 충족할까요?","충족하지 않는다","충족한다","미만은 경계값을 포함하지 않습니다. 실제 출입·구조에는 측정, 환기, 감시, 구조계획 등 별도 안전조치가 필요해요."],
    ["s409","MSDS 물질안전보건자료 국소배기장치 제어풍속 후드","화학물질 정보와 배기장치 연결하기","물질안전보건자료에는 위험성, 응급조치, 취급·저장 방법, 노출 방지와 보호구 정보가 담깁니다. 국소배기는 유해물질이 퍼지기 전 발생원 가까이에서 잡아요.","후드는 오염 공기를 받아들이는 입구, 덕트는 옮기는 관, 공기정화장치는 오염물질을 제거하는 부분, 송풍기는 공기를 움직이는 동력입니다.","발생원 주변에서 오염물질을 잡아들이는 입구는?","후드","덕트","후드는 포집하고 덕트는 운반합니다. 발생원에서의 제어풍속과 관 속 반송속도도 다른 값입니다."],
    ["s501","추락 낙하 개구부 안전난간 발끝막이판 추락방호망","사람이 떨어질까, 물건이 떨어질까","사람이 높은 곳에서 떨어지는 추락과 공구·자재가 떨어지는 낙하를 나눠 보세요. 개구부는 바닥 등에 열린 구멍입니다. 덮개나 난간은 사람이 위험 공간으로 들어가거나 빠지는 것을 막습니다.","난간 맨 위의 상부 난간대와 그 아래의 중간 난간대는 사람의 추락을 막고, 바닥 가장자리의 발끝막이판은 주로 물체가 아래로 떨어지는 것을 막습니다.","발판 위 공구가 굴러 아래로 떨어지는 것을 직접 막는 부재는?","발끝막이판","상부 난간대","공구가 움직이는 높이는 바닥 부근입니다. 보호 대상과 설치 위치를 함께 기억하세요."],
    ["s502","비계 띠장 장선 가새 벽이음 작업발판 강관비계","비계와 동바리는 무엇을 받칠까","비계는 사람이 올라가 일할 통로와 작업 공간을 지지하고, 동바리는 굳기 전 콘크리트 등을 받치는 임시 지지 구조입니다. 수직 기둥이 무게를 받고 대각선 가새가 옆으로 찌그러지는 것을 줄여요.","건물과 비계를 묶어 흔들림과 넘어짐을 억제하는 것은 벽이음입니다. 기둥을 길이 방향으로 잇는 수평재는 띠장, 그에 가로로 걸치는 부재는 장선입니다.","사각 틀이 옆으로 기울어 평행사변형이 되는 것을 억제하는 대각재는?","가새","발끝막이판","대각선으로 연결하면 삼각형이 만들어져 형태 변화에 강해집니다. 발끝막이판은 물체 낙하 방지용이에요."],
    ["s503","굴착면 기울기 경암 풍화암 연암 지반의종류","굴착 기울기에서 1은 어느 방향일까","기울기 1 대 n은 높이 1에 수평거리 n입니다. 같은 높이에서 뒤 숫자가 클수록 멀리 뻗어 더 완만해요. 별표 11 기준은 모래 1 대 1.8, 연암·풍화암 1 대 1.0, 경암 1 대 0.5, 그 밖의 흙 1 대 1.2입니다.","높이 3 m를 모래 기준으로 단순 계산하면 수평거리 3×1.8 = 5.4 m입니다. 비탈면 자체의 대각선 길이가 아니에요.","높이 4 m인 풍화암에 표의 비율을 적용한 수평거리는?","4 m","3.2 m","풍화암과 연암은 1 대 1.0이므로 4×1.0입니다. 구기출의 풍화암 0.8과 구분하세요. 실제 작업에는 설계·지반 조건을 확인합니다."],
    ["s504","흙막이 버팀대 띠장 지보공 경사계 지하수위계","흙막이의 힘은 어디로 이동할까","땅을 파면 옆 흙이 안으로 밀려오려 해요. 흙막이 벽이 먼저 힘을 받고, 수평 부재인 띠장이 힘을 모아 버팀대에 전달합니다. 버팀대에는 길이 방향으로 누르는 힘이 작용해요.","벽이 옆으로 얼마나 움직였는지는 경사계, 버팀대의 축력은 하중계, 물 높이 변화는 지하수위계와 연결합니다.","버팀대를 길이 방향으로 얼마나 세게 누르는지 확인하려면?","하중계","지하수위계","측정 대상은 힘입니다. 이동 거리나 물 높이를 측정하는 기기와 구분해요."],
    ["s505","보일링 히빙 파이핑 굴착저면 지하수","굴착 바닥이 솟는 두 가지 원인","연약한 점토에서 주변 흙의 무게를 버티지 못해 굴착 바닥이 밀려 올라오는 현상은 히빙입니다. 모래 지반에서 물이 위로 흐르며 흙 입자가 떠오르는 현상은 보일링이에요.","물이 끓듯 모래와 물이 올라오면 보일링, 물길을 따라 흙 입자가 씻겨 나가 관 모양 통로가 커지면 파이핑으로 봅니다.","연약한 점토와 주변 상재하중 때문에 바닥이 부풀어 오른다면?","히빙","보일링","흙의 종류와 원인이 함께 단서입니다. 위로 올라온다는 모양만 보고 고르면 헷갈려요."],
    ["s506","거푸집 측압 타설속도 슬럼프 동바리","더운 날과 추운 날의 거푸집 측압","거푸집은 굳지 않은 콘크리트의 모양을 잡는 틀이에요. 액체처럼 움직이는 콘크리트가 벽을 옆으로 미는 힘을 단위면적당 나타낸 값이 측압입니다.","빨리 부으면 아래층이 굳기 전에 위에 더 쌓입니다. 다른 조건이 같을 때 기온이 낮아 응결이 늦어져도 유동 상태가 길어져 측압이 커질 수 있어요.","같은 온도에서 타설 속도만 빨라지면 일반적으로 측압은?","커진다","작아진다","아직 굳지 않은 층의 높이가 커지기 때문입니다. 실제 설계에는 배합·다짐·타설 방법 등도 함께 반영합니다."],
    ["s507","건설기계 굴착기 전도 아웃트리거 작업반경 유도자","장비가 넘어지는 원리를 거리로 보기","전도는 장비가 지지 경계를 넘어 기울어지는 현상입니다. 회전시키려는 작용인 모멘트는 힘에 회전축부터 힘의 작용선까지의 수직거리를 곱해요.","같은 하중 10 kN이 수평으로 2 m 떨어져 작용하면 20 kN·m, 4 m 떨어지면 40 kN·m예요. 받침을 펴도 지반이 내려앉으면 안정성이 깨질 수 있습니다.","들고 있는 힘은 같고 수평거리만 세 배가 되면 하중 모멘트는?","3배","그대로","거리도 식에 들어갑니다. 정격하중표와 지반, 작업반경 통제 조건을 빼고 이 식만으로 인양 가능 여부를 판단하지 않습니다."],
    ["s508","터널 록볼트 숏크리트 지보공 막장 낙반","터널의 앞면과 천장 구별하기","터널을 파고 들어가는 맨 앞 작업면을 막장이라고 해요. 위쪽 암반 조각이 떨어지는 것이 낙반입니다. 지보는 굴착으로 약해진 주변을 지지하는 구조나 공법을 말해요.","숏크리트는 굴착면에 콘크리트를 뿜어 표면을 지지합니다. 록볼트는 암반 안으로 들어가 분리되기 쉬운 암반을 서로 묶어 거동을 줄입니다.","암반 안쪽을 보강하는 긴 막대형 부재는?","록볼트","숏크리트","막대형 부재와 뿜어 붙인 층을 구별해요. 둘을 함께 사용하는 경우도 있습니다."]
  ];
  const courses = new Map();
  const norm = x => String(x||"").normalize("NFKC").toLowerCase().replace(/<[^>]*>|&[a-z]+;|[^가-힣a-z0-9]/g,"");
  const key = () => typeof CUR_KEY === "undefined" ? "safety" : CUR_KEY;
  let lastKey, mode = "start", filter = "all", query = "", links;
  function units() {
    const k = key();
    if (k === "weld_eng") return [];
    if (!courses.has(k)) {
      const allowed = k === "safety" ? "s" : k === "weld_arc" ? "wa" : "wc";
      const list = rows.filter(r => allowed.includes(r[0][0])).map(([id,words,title,summary,example,ask,yes,no,why],i)=>{
        const s=+id[1], tag=({a:"피복아크",c:"CO₂",w:"용접 공통",s:"산업안전"})[id[0]];
        const keywords=words.split(" ");
        const options=[yes,no];
        if ((i*17+id.charCodeAt(0)+Math.floor(i/3))%5<2) options.reverse();
        return {id,s,tag,title,summary,example,ask,yes,options,why,keywords,i,
          index:norm([words,title,summary,example,ask,yes,why].join(" ")),
          points:["<b>예시</b> "+example,"<b>확인</b> "+ask+"<br>① "+options[0]+"　② "+options[1],"<b>정답</b> "+yes+" · "+why]};
      });
      courses.set(k,list);
    }
    return courses.get(k);
  }
  const states=new Map();
  /* 다른 기기에서 확인한 것이 합쳐지면(sync.js) 읽어 둔 결과에도 더한다 */
  document.addEventListener("cbt-sync",()=>{for(const [k,s] of states)Object.assign(s.results,lsGet("cbt-intro-v1-"+k)?.results)});
  function progress(){
    if(!states.has(key())){
      const saved=lsGet("cbt-intro-v1-"+key());
      states.set(key(),{at:saved?.at,results:{...saved?.results}});
    }
    return states.get(key());
  }
  function save(){lsSet("cbt-intro-v1-"+key(),progress());}
  const tokens = u => [...new Set(u.keywords.map(norm).filter(w=>w.length>=2 && !/^\d+$/.test(w)))];
  /* 단원과 기출을 맞춰 보는 일은 필요한 단원만 그때 한다. 한꺼번에 하면 휴대폰에서 첫 화면이 1초 넘게 늦어진다 */
  function index() {
    if(links?.q===Q) return links;
    const docs = ALL.filter(id=>!Q[id].out).map(id=>{
      const it=Q[id];
      return {id,s:it.s,q:norm(it.q),a:norm(it.o[it.a-1]),o:it.o.map(norm).join("|"),ex:norm(it.ex)};
    });
    const recentSet=new Set(getBulkRounds("5y").flatMap(r=>r.qids));
    function matches(unit,history,from=docs){
      const ws=tokens(unit), out=[];
      const title=norm(unit.title);
      for(const d of from){
        if(history && !recentSet.has(d.id)) continue;
        let score=0;
        for(const word of ws){
          const w=Math.min(6,word.length)+(unit.index && title.includes(word)?4:0);
          if(d.q.includes(word))score+=8+w;
          else if(d.a.includes(word))score+=5+w;
          else if(d.ex.includes(word))score+=2+w/2;
          else if(history && d.o.includes(word))score+=1;
        }
        if(score && (history || score>=5 || d.s===unit.s))out.push({id:d.id,score:score+(unit.s===d.s?3:0)});
      }
      return out.sort((a,b)=>b.score-a.score);
    }
    const byId=new Map(docs.map(d=>[d.id,d]));
    const later=(list,history)=>{
      const made=new Map();
      return {get(id){
        const u=made.has(id)?null:list.find(x=>x.id===id);
        if(u)made.set(id,matches(u,history));
        return made.get(id);
      }};
    };
    const scored=new Map();
    const among=(u,ids)=>{
      const m=scored.get(u.id)||new Map(), fresh=ids.filter(id=>!m.has(id));
      scored.set(u.id,m);
      for(const id of fresh)m.set(id,0);
      for(const row of matches(u,false,fresh.map(id=>byId.get(id)).filter(Boolean)))m.set(row.id,row.score);
      return ids.filter(id=>m.get(id)).map(id=>({id,score:m.get(id)})).sort((a,b)=>b.score-a.score);
    };
    links={q:Q,all:later(units(),false),recent:later(getConceptPack().items,true),among};
    return links;
  }
  function order(rows){
    const bonus=id=>{const e=hEntry(id);return !e?2:e[2]?0:6};
    return rows.slice().sort((a,b)=>b.score+bonus(b.id)-a.score-bonus(a.id)).map(r=>r.id);
  }
  function related(item){return order(index().recent.get(item.id)||[])}
  function hint(id){
    const list=units(); if(!list.length)return "";
    const bank=index();
    const hits=[];
    for(const [map,arr] of [[bank.all,list],[bank.recent,getConceptPack().items]]){
      for(const u of arr){
        const row=map.get(u.id)?.find(r=>r.id===id);
        if(row && row.score>=6)hits.push({u,score:row.score});
      }
      if(hits.length)break;
    }
    if(!hits.length)return "";
    const u=hits.sort((a,b)=>b.score-a.score)[0].u;
    return `<details class="baseHint"><summary>개념 다시 보기 · ${escHtml(u.title)}</summary><p>${escHtml(u.summary)}</p>${diagram(u.id)}<p>${u.example?escHtml(u.example):(u.points||[]).join("<br>")}</p></details>`;
  }
  function btn(action,label,active=false){
    return `<button type="button" class="c-filter" data-learn="${action}" aria-pressed="${active}">${label}</button>`;
  }
  function tabs(pack){
    return `<div class="baseTabs">${btn("start","처음부터 배우기 · "+units().length,mode==="start")}${btn("notes","핵심 요약 · "+pack.items.length,mode==="notes")}</div>`;
  }
  function results(u){return progress().results[u.id]}
  let missedNow;
  const missed=()=>{
    if(!missedNow){missedNow=ALL.filter(id=>{const e=hEntry(id);return e && !e[2]});Promise.resolve().then(()=>{missedNow=null});}
    return missedNow;
  };
  const wrong=u=>{const ids=missed();return ids.length?index().among(u,ids):[]};
  const weak=u=>results(u)===false || wrong(u).length>0;
  function visible(){
    return units().filter(u=>(filter==="all" || (filter==="weak"?weak(u):filter==="new"?results(u)!==true:filter===String(u.s))) && (!query||u.index.includes(norm(query))));
  }
  function outline(){
    const sel=visible();
    return sel.map(u=>`<button type="button" data-learn="open:${u.id}" ${u.id===progress().at?'aria-current="step"':''}><span>${String(u.i+1).padStart(2,"0")}</span><span>${escHtml(u.title)}</span><small>${results(u)===true?"통과":results(u)===false?"다시":""}${wrong(u).length?" · 기출 오답":""}</small></button>`).join("")||'<p>해당하는 단원이 없어요. 다른 검색어나 전체를 선택해 보세요.</p>';
  }
  function show(pack){
    if(lastKey!==key()){
      lastKey=key();mode="start";filter="all";query="";
      C_QUERY=""; C_SUBJ="all"; C_ONLY_UNLEARNED=false;
    }
    const list=units();if(!list.length || mode==="notes")return false;
    const p=progress(), u=list.find(x=>x.id===p.at)||list[0];
    p.at=u.id;
    const count=list.filter(x=>results(x)===true).length;
    const due=list.filter(weak);
    const found=index().all.get(u.id), err=wrong(u);
    const pane=els("pane-concept");
    const quick=list.find(x=>results(x)!==true);
    const title=key()==="safety"?"산업안전기사":CERT.name;
    const sources=key()==="safety"
      ? '<a href="https://www.law.go.kr/법령/산업안전보건기준에관한규칙" target="_blank" rel="noopener">안전보건규칙</a> · <a href="https://www.law.go.kr/법령/산업안전보건법시행규칙" target="_blank" rel="noopener">교육 기준 등 시행규칙</a> · <a href="https://www.law.go.kr/행정규칙/사업장위험성평가에관한지침" target="_blank" rel="noopener">위험성평가 지침</a>'
      : '<a href="https://www.twi-global.com/technical-knowledge/faqs/faq-what-is-mig-mag-welding" target="_blank" rel="noopener">TWI · MIG와 MAG</a> · <a href="https://www.twi-global.com/technical-knowledge/faqs/faq-when-manual-metal-arc-welding-which-electrode-polarity-should-i-use" target="_blank" rel="noopener">전극 극성</a> · <a href="https://www.law.go.kr/법령/산업안전보건기준에관한규칙" target="_blank" rel="noopener">안전보건규칙</a>';
    els("tab-concept").innerHTML=`개념서<small>입문 ${list.length}강</small>`;
    pane.innerHTML=tabs(pack)+`
      <div class="concept-head">
        <div class="concept-head-top"><div><b>${escHtml(title)} · 기초부터 한 강씩</b><small>예시를 읽고 한 문제만 맞혀 보세요. 틀려도 기출 점수에는 영향이 없어요.</small></div>
        <button class="chip pdf" type="button" data-learn="print">입문서 PDF · 인쇄</button></div>
        <div class="concept-prog"><span id="baseCount">확인 통과 ${count} / ${list.length}</span><div class="meter good"><i id="baseMeter" style="width:${count*100/list.length}%"></i></div></div>
        <div class="baseRow">${quick?btn("open:"+quick.id,"다음 미통과 · "+(quick.i+1)+"강"):"모든 확인 문제를 맞혔어요."}
        ${btn("weak","다시 볼 개념 "+due.length)}${btn("index","전체 목차 · 검색")}</div>
      </div>
      <div class="baseIndex" hidden id="baseIndex">
        <input type="search" class="concept-search" id="baseQuery" aria-label="입문 단원 검색" placeholder="${key()==="safety"?"도수율, 신뢰도, 굴착…":"극성, 용입, 제3각법…"}" value="${escHtml(query)}">
        <div class="baseRow" id="baseFilters"></div><div id="baseList"></div>
      </div>
      <article class="concept-card baseLesson" id="baseLesson">
        <div class="concept-badges"><span class="chip go">${u.i+1} / ${list.length}강</span><span class="chip">${escHtml(SUBJ[u.s].short)}</span>${key()==="safety"?"":'<span class="chip">'+u.tag+'</span>'}</div>
        <h3>${escHtml(u.title)}</h3><p>${escHtml(u.summary)}</p>${diagram(u.id)}
        <div class="baseExample"><b>예시로 이해하기</b><p>${escHtml(u.example)}</p></div>
        <div class="baseCheck"><strong>확인 문제</strong><p>${escHtml(u.ask)}</p>
        ${u.options.map((x,i)=>`<button type="button" data-learn="pick:${i}">${i?"②":"①"} ${escHtml(x)}</button>`).join("")}
        <div id="baseAnswer" aria-live="polite">${results(u)===true?"이미 통과한 문제예요. 다시 풀어도 됩니다.":results(u)===false?"한 번 더 생각해 보세요.":""}</div></div>
        <div class="baseRow">
        ${u.i?btn("open:"+list[u.i-1].id,"‹ 이전 강"):""}
        ${list[u.i+1]?btn("open:"+list[u.i+1].id,"다음 강 ›",true):btn("notes","핵심 요약 보기 ›",true)}
        ${found.length?btn("practice","관련 기출 "+Math.min(3,found.length)+"문제"):""}
        ${err.length?btn("wrong","관련 오답 "+Math.min(5,err.length)+"문제"):""}
        </div>
        <small>${found.length?"관련 문제는 수록된 전체 회차에서 핵심어로 찾습니다. ":""}${key()==="weld_co2"?"기출은 구 특수용접기능사 자료입니다. ":""}${lsOK?"확인 진도는 이 브라우저에 저장됩니다.":"저장소를 쓸 수 없어 새로고침하면 확인 진도가 사라집니다."}</small>
      </article>
      <div class="baseRef"><b>더 읽기</b> · ${sources}<br>필기 학습용입니다. 구기출의 법령·규격은 시행 시점에 따라 다를 수 있습니다. 실제 작업에는 현행 규정과 장비별 절차를 따르세요.</div>`;
    els("baseQuery").oninput=e=>{query=e.target.value;els("baseList").innerHTML=outline()};
    return true;
  }
function diagram(id) {
  const line=(d,color="currentColor",w=2)=>'<path fill="none" stroke="'+color+'" stroke-width="'+w+'" d="'+d+'"/>';
  const label=(x,y,t,color="currentColor")=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" font-weight="600" fill="'+color+'">'+t+'</text>';
  const ink="var(--accent,#0e6a8c)";
  const area=d=>'<path d="'+d+'" fill="'+ink+'" fill-opacity=".16" stroke="'+ink+'" stroke-width="2"/>';
  const box=(x,y,w,h)=>area("M"+x+" "+y+"h"+w+"v"+h+"h-"+w+"Z");
  let g="";
  switch(id){
    case "w101":
      g=line("M12 59H308M12 59v43h296V59")+area("M110 59Q160 16 210 59Q160 118 110 59Z")+line("M94 59Q160 146 226 59",ink)+label(160,24,"덧살")+line("M160 29V39")+label(48,85,"모재")+label(160,76,"용입")+label(265,37,"열영향부")+line("M258 41L211 71");
      break;
    case "w106": case "w103":
      g=box(60,13,18,83)+box(60,96,200,16)+area("M78 96V22L152 96Z")+line("M78 96L115 59M109 65l6 6 6-6")+label(180,49,"이론 목두께")+line("M146 53L106 75")+label(36,65,"각장")+label(115,129,"각장")+label(222,88,"필릿 단면",ink);
      break;
    case "a101":
      g=box(40,44,220,46)+box(40,60,252,14)+label(137,25,"피복제")+line("M137 30V50")+label(218,116,"금속 심선")+line("M218 101V68");
      break;
    case "a103":
      g=label(80,22,"정극성 · DCEN")+label(240,22,"역극성 · DCEP")+box(44,35,72,31)+box(204,35,72,31)+label(80,55,"봉 −")+label(240,55,"봉 +")+box(19,90,122,25)+box(179,90,122,25)+label(80,108,"모재 +")+label(240,108,"모재 −")+line("M80 67l-6 10h10l-5 12M240 67l-6 10h10l-5 12",ink);
      break;
    case "c101": case "c103":
      g=box(138,12,32,48)+line("M115 12V77M193 12V77",ink,6)+line("M154 1V89","currentColor",4)+line("M154 90l-5 8h10l-5 8",ink,3)+box(57,107,192,14)+label(56,35,"가스 노즐")+line("M88 31H113")+label(246,28,"콘택트 팁")+line("M170 25H211")+label(249,71,"돌출 길이")+line("M177 60h10m-5 0v29m-5 0h10M190 73h24")+label(71,96,"아크 길이")+line("M105 93L144 98");
      break;
    case "w301":
      g=label(80,17,"제3각법")+label(240,17,"제1각법");
      for(const [x,y,t] of [[9,28,"평면"],[9,62,"정면"],[82,62,"우측면"],[165,62,"우측면"],[238,62,"정면"],[238,96,"평면"]])g+=box(x,y,69,30)+label(x+34,y+20,t);
      break;
    case "s205":
      g=label(160,16,"직렬 · 두 곳 모두 통과")+line("M20 41H76M130 41H190M244 41H300")+box(76,28,54,26)+box(190,28,54,26)+label(103,46,"A")+label(217,46,"B")+line("M20 101H61V82H132M61 101V120H132M188 82H259V120H188M259 101H300")+box(132,69,56,26)+box(132,107,56,26)+label(160,87,"A")+label(160,125,"B")+label(66,144,"병렬 · 한 길만 통과");
      break;
    case "s301":
      for(const x of [43,109,226])g+='<circle cx="'+x+'" cy="58" r="30" fill="none" stroke="currentColor" stroke-width="2"/>';
      g= g+line("M29 42h28l-7-7M57 42l-7 7M124 42H96l7-7M96 42l7 7M212 42h28l-7-7M240 42l-7 7")+box(260,22,15,75)+line("M76 5V47l-5-6M76 47l5-6M303 10L258 54l2-9M258 54l9-1",ink,3)+label(76,113,"롤러 + 롤러")+label(239,113,"회전 + 고정")+label(76,134,"물림점",ink)+label(239,134,"끼임점",ink);
      break;
    case "s503":
      g=area("M85 21V101H229Z")+label(49,67,"높이 1")+label(157,124,"수평거리 1.8")+label(209,40,"모래",ink)+line("M85 91h10v10");
      break;
    case "s501":
      g=line("M74 15V113M192 15V113M74 18H192M74 63H192",ink,5)+box(74,96,118,16)+line("M30 114H271M193 18H219M193 63H219M193 104H219")+label(263,22,"상부 난간대")+label(263,68,"중간 난간대")+label(263,109,"발끝막이판");
      break;
    default:return "";
  }
  return '<svg class="baseFig" width="320" height="150" viewBox="0 0 320 150" aria-hidden="true" style="max-width:100%;display:block;margin:auto">'+g+'</svg>';
}
  function drawIndex(){
    els("baseIndex").hidden=false;
    const opts=[["all","전체"],["new","미통과"],["weak","다시 볼 개념"],...[...new Set(units().map(u=>u.s))].map(s=>[String(s),SUBJ[s].short])];
    els("baseFilters").innerHTML=opts.map(([k,v])=>btn("filter:"+k,escHtml(v),k===filter)).join("");
    els("baseList").innerHTML=outline();
  }
  function action(button){
    const [op,arg]=button.dataset.learn.split(":");
    const list=units(), p=progress(), u=list.find(x=>x.id===p.at)||list[0];
    if(op==="print"){openConceptPrintSheet(true);return}
    if(op==="index" || op==="weak"){
      if(!els("baseIndex").hidden && filter===(op==="weak"?"weak":"all")){els("baseIndex").hidden=true;return}
      filter=op==="weak"?"weak":"all"; query="";els("baseQuery").value="";
      drawIndex();els("baseIndex").scrollIntoView({block:"nearest"});return;
    }
    if(op==="filter"){filter=arg;drawIndex();return}
    if(op==="pick"){
      const ok=u.options[+arg]===u.yes;
      p.results[u.id]=ok;save();
      const n=list.filter(v=>results(v)===true).length;
      els("baseCount").textContent="확인 통과 "+n+" / "+list.length;
      els("baseMeter").style.width=(100*n/list.length)+"%";
      const feedback=els("baseAnswer");
      feedback.className=ok?"baseRight":"baseMiss";
      feedback.textContent=(ok?"맞았어요. ":"다시 짚어 볼게요. 정답은 ‘"+u.yes+"’입니다. ")+u.why;
      for(const b of els("baseLesson").querySelectorAll("[data-learn^='pick:']"))b.setAttribute("aria-pressed",String(b===button));
      const weakBtn=els("pane-concept").querySelector('[data-learn="weak"]');
      weakBtn.textContent="다시 볼 개념 "+list.filter(weak).length;
      const next=list.find(v=>results(v)!==true);
      const jump=els("pane-concept").querySelector(".concept-head .baseRow");
      jump.innerHTML=(next?btn("open:"+next.id,"다음 미통과 · "+(next.i+1)+"강"):"모든 확인 문제를 맞혔어요.")+btn("weak",weakBtn.textContent)+btn("index","전체 목차 · 검색");
      if(!els("baseIndex").hidden)drawIndex();
      return;
    }
    if(op==="practice" || op==="wrong"){
      const ids=order(op==="wrong"?wrong(u):index().all.get(u.id)).slice(0,op==="wrong"?5:3);
      if(lsGet(LS.s)?.list?.length && !confirm("새 기출 연습을 시작하면 이 종목의 이어풀기 내역이 바뀝니다. 시작할까요?"))return;
      if(ids.length)startSession("practice","입문 개념 · "+(u.i+1)+"강",u.title,ids,0);
      return;
    }
    if(op==="open"){p.at=arg;save();mode="start"}
    if(op==="notes"||op==="start")mode=op;
    renderConceptPane();els(op==="open"?"baseLesson":"pane-concept").scrollIntoView({block:"start"});
  }
  function printPack(){return {items:units(),period:"입문 · 예제와 확인 문제"}}
  function printFig(u){return u.ask?diagram(u.id):""}
  function notes(pack){
    if(!units().length)return;
    els("pane-concept").insertAdjacentHTML("afterbegin",tabs(pack));
    els("tab-concept").innerHTML="개념서<small>입문 "+units().length+"강</small>";
    els("conceptSearch").placeholder=key()==="safety"?"예: 신뢰도, 교육, 누전":"예: 극성, 용접봉, 투상";
  }
  return {action,show,notes,related,printPack,printFig,hint,units};
})();
