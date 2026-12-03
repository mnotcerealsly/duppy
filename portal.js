
const $=s=>document.querySelector(s);const login=$('#login'),dash=$('#dashboard');
function showDash(){login.classList.add('hidden');dash.classList.remove('hidden');setPanel('home')}
function showLogin(){login.classList.remove('hidden');dash.classList.add('hidden');$('#user').value='newcomer';$('#pass').value='duppy1874';$('#login-error').textContent=''}
try{if(sessionStorage.getItem('uwp-demo-session')==='1')showDash()}catch(e){}
$('#login-form').addEventListener('submit',e=>{e.preventDefault();const user=$('#user').value.trim(),pass=$('#pass').value;if(user==='newcomer'&&pass==='duppy1874'){try{sessionStorage.setItem('uwp-demo-session','1')}catch(e){}showDash()}else{$('#login-error').textContent='체험 계정 정보를 다시 확인해 줘.'}});
$('#logout').addEventListener('click',()=>{try{sessionStorage.removeItem('uwp-demo-session')}catch(e){}showLogin()});
function setPanel(name){document.querySelectorAll('.portal-section').forEach(n=>n.classList.toggle('active',n.id==='panel-'+name));document.querySelectorAll('.side [data-panel]').forEach(n=>n.classList.toggle('active',n.dataset.panel===name));window.scrollTo({top:0,behavior:'auto'})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-panel]');if(b)setPanel(b.dataset.panel);const h=e.target.closest('[data-housing]');if(h){document.querySelectorAll('[data-housing]').forEach(n=>n.classList.toggle('active',n===h));renderHousing(h.dataset.housing)}});
const housing={north:[['Fir Hall','오래된 석조 건물 · 정숙동'],['Juniper Hall','딕 거주 2인실 · 공용 라운지/연습공간은 구성안'],['Hemlock Hall','신입생 생활 중심'],['Spruce Hall','공용 스터디룸과 주방'],['Madrona Hall','상급생·학년 혼합 거주']],west:[['Seabrook Hall','테오 거주 1인실 · 상급생 거주 비중은 구성안'],['Harbor Hall','파비안 거주 3인실 · 공용 공간 시설은 구성안'],['Soundview Hall','전망 좋은 휴게공간'],['Tidewater Hall','학년 혼합 거주'],['Breakwater Hall','운동·커뮤니티 시설 인접'],['Rainier Hall','학업 지원 및 스터디룸'],['Westbridge Hall','생활 편의시설 인접']],apartments:[['Brooklyn Court','학부 상급생·대학원생 혼합'],['Roosevelt Court','대학가 외곽 주거'],['Portage Court','장기 거주'],['Union Bay Apartments','수변 생활권'],['Cedar Court','상급생 주거'],['West Campus Apartments','서쪽 캠퍼스 접근성']]};
function renderHousing(type){$('#housing-list').innerHTML=housing[type].map(([n,d])=>`<article class="unit"><strong>${n}</strong><small>${d}</small></article>`).join('')};renderHousing('north');
const facilities=[['Whitcomb Library','중앙도서관 · 역사적 열람실'],['Founders Square','중앙 광장'],['Bellamy Hall','공식 행사·대강당'],['Pacific Union','학생회관·식당·학생 자치'],['Pacific Learning Commons','스터디룸·디지털 공동 학습'],['Alder Arts & Design Center','학교 시설명 확정 · 디자인 스튜디오는 북동쪽(세부 건물 배정 미정)'],['Student Health & Wellness Center','건강·상담 지원'],['Student Services Center','학적·등록·재정지원'],['Women’s Resource & Equity Center','여성 권익·학생지원'],['Campus Makerspace','공동 제작·3D 프린팅'],['Pacific Recreation Center','운동·체력단련'],['Thunder Hall','북쪽 수변 · Orcas Stadium 인근 마칭밴드 전용 연습시설'],['Orcas Stadium','북쪽 수변 · Thunder Hall 인근 미식축구 경기장'],['Orcas Arena','실내 스포츠 시설']];
$('#facility-list').innerHTML=facilities.map(([n,d])=>`<article class="unit"><strong>${n}</strong><small>${d}</small></article>`).join('');


// 학교 전체가 볼 수 있는 주요 행사만 표시한다. 날짜가 확정되지 않은 개별 훈련·수업은 제외.
const schoolEvents={
 '2027-09-01':[['가을학기 개강','fixed']],
 '2027-09-06':[['노동절 휴강 · 일정안','draft']],
 '2027-10-18':[['홈커밍 주간 시작','fixed']],
 '2027-10-23':[['홈커밍 경기','fixed'],['마칭밴드 공연','fixed']],
 '2027-11-06':[['Eta Pi Delta 갈라','fixed']],
 '2027-11-24':[['휴강 · 일정안','draft']],
 '2027-11-25':[['추수감사절','fixed']],
 '2027-11-26':[['휴강 · 일정안','draft']],
 '2027-12-13':[['기말고사 · 일정안','draft']],
};
let portalMonth=9; // 2027년 10월부터 표시
function drawSchoolCalendar(){
 const grid=$('#event-calendar');if(!grid)return;
 const year=2027,month=portalMonth;
 $('#month-caption').textContent=`${year}년 ${month+1}월`;
 $('#prev-month').disabled=month<=8;$('#next-month').disabled=month>=11;
 const weekday=['일','월','화','수','목','금','토'];
 const firstDay=new Date(year,month,1).getDay();
 const days=new Date(year,month+1,0).getDate();
 let html=weekday.map(d=>`<div class="cal-weekday">${d}</div>`).join('');
 for(let i=0;i<firstDay;i++)html+='<div class="cal-day empty" aria-hidden="true"></div>';
 for(let day=1;day<=days;day++){
   const key=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
   const events=schoolEvents[key]||[];
   html+=`<div class="cal-day ${events.length?'has-event':''}" aria-label="${month+1}월 ${day}일${events.length?', '+events.map(e=>e[0]).join(', '):''}">
   <span class="day-number">${day}</span>${events.map(e=>`<span class="cal-event ${e[1]}">${e[0]}</span>`).join('')}</div>`;
 }
 grid.innerHTML=html;
}
$('#prev-month')?.addEventListener('click',()=>{portalMonth=Math.max(8,portalMonth-1);drawSchoolCalendar()});
$('#next-month')?.addEventListener('click',()=>{portalMonth=Math.min(11,portalMonth+1);drawSchoolCalendar()});
drawSchoolCalendar();
