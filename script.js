const navbar=document.querySelector(".navbar");
const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav-links");

menuToggle.addEventListener("click",()=>{
 const open=menuToggle.getAttribute("aria-expanded")==="true";
 menuToggle.setAttribute("aria-expanded",String(!open));
 nav.classList.toggle("open",!open);
 document.body.classList.toggle("menu-open",!open);
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
 menuToggle.setAttribute("aria-expanded","false");nav.classList.remove("open");document.body.classList.remove("menu-open");
}));
window.addEventListener("scroll",()=>navbar.classList.toggle("scrolled",scrollY>30),{passive:true});

const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}})
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.querySelectorAll(".stress-card").forEach(card=>{
 const button=card.querySelector(".card-toggle");
 const toggle=()=>{
  const open=card.classList.toggle("open");
  button.setAttribute("aria-expanded",String(open));
  button.childNodes[0].textContent=open?"Мысалды жасыру ":"Көбірек мысал ";
  button.querySelector("span").textContent=open?"−":"+";
 };
 button.addEventListener("click",toggle);
});

const stages=[...document.querySelectorAll(".stage")];
stages.forEach(stage=>stage.addEventListener("click",()=>{
 stages.forEach(item=>{const active=item===stage;item.classList.toggle("active",active);item.setAttribute("aria-selected",String(active))});
 document.querySelectorAll("[data-stage-text]").forEach(p=>p.hidden=p.dataset.stageText!==stage.dataset.stage);
}));

const questions=[
 {q:"Стресс дегеніміз не?",a:["Тек жағымсыз эмоция.","Адамның күрделі жағдайларға табиғи жауабы.","Мінездің әлсіздігі.","Тек физикалық шаршау."],c:1,e:"Стресс — күрделі немесе талаптары жоғары жағдайларға берілетін психологиялық және физиологиялық жауап."},
 {q:"Эустресске қай мысал сәйкес келеді?",a:["Үнемі демалыссыз жұмыс істеу.","Емтихан алдында дайындыққа ынталандыратын қобалжу.","Ұзақ уақыт бойы шамадан тыс шаршау.","Барлық міндеттен бас тарту."],c:1,e:"Эустресс кей жағдайда адамға ынта беріп, мақсатқа жетуге көмектесуі мүмкін."},
 {q:"Ганс Сельенің моделінде қай кезеңдер бар?",a:["Қуаныш, қорқыныш, демалыс.","Үрей, төзімділік, титықтау.","Оқу, жұмыс, демалыс.","Ой, сезім, әрекет."],c:1,e:"Жалпы бейімделу синдромы үш кезеңнен тұрады: үрей, төзімділік және титықтау."},
 {q:"Психологиялық тұрақтылық нені білдіреді?",a:["Ешқашан стресс сезінбеу.","Барлық мәселені жалғыз шешу.","Қиындыққа бейімделіп, қалпына келе алу қабілеті.","Эмоцияларды толығымен жасыру."],c:2,e:"Психологиялық тұрақтылық — қиындықтарды жеңуге және бейімделуге көмектесетін қабілеттер жиынтығы."},
 {q:"Студент бірнеше тапсырманы орындай алмай жүр. Ең тиімді алғашқы қадам қандай?",a:["Барлық тапсырмадан бас тарту.","Өз мүмкіндігін ескермей жұмыс істей беру.","Тапсырмаларды бөліп, басымдықтарды анықтау және қажет болса көмек сұрау.","Мәселені елемеу."],c:2,e:"Міндеттерді құрылымдау, ресурстарды бағалау және әлеуметтік қолдау пайдалану мәселені басқаруға көмектеседі."}
];
let qi=0,score=0,answered=false;
const qText=document.querySelector("#questionText"),answers=document.querySelector("#answerButtons"),feedback=document.querySelector("#quizFeedback");
const next=document.querySelector("#nextQuestion"),progress=document.querySelector("#quizProgress"),qNumber=document.querySelector("#questionNumber"),scoreText=document.querySelector("#quizScore");
function render(){
 answered=false;const item=questions[qi];
 qNumber.textContent=`СҰРАҚ ${String(qi+1).padStart(2,"0")} / 05`;progress.style.width=`${((qi+1)/5)*100}%`;scoreText.textContent=`Ұпай: ${score}`;
 qText.textContent=item.q;feedback.textContent="";next.hidden=true;answers.innerHTML="";
 item.a.forEach((text,i)=>{
  const button=document.createElement("button");button.type="button";button.className="answer-button";
  button.innerHTML=`<span>${String.fromCharCode(65+i)}</span><strong>${text}</strong>`;
  button.addEventListener("click",()=>select(i));answers.appendChild(button);
 });
}
function select(i){
 if(answered)return;answered=true;const item=questions[qi];
 [...answers.children].forEach((button,n)=>{button.disabled=true;if(n===item.c)button.classList.add("correct")});
 if(i===item.c){score++;feedback.innerHTML=`<strong style="color:#3d7563">Дұрыс.</strong> ${item.e}`}
 else{answers.children[i].classList.add("incorrect");feedback.innerHTML=`<strong style="color:#9b664b">Жақын, бірақ тағы бір қарап көрейік.</strong> ${item.e}`}
 scoreText.textContent=`Ұпай: ${score}`;next.hidden=false;
 next.childNodes[0].textContent=qi===4?"Нәтижені көру ":"Келесі сұрақ ";
}
next.addEventListener("click",()=>{
 if(qi<4){qi++;render()}else{
  document.querySelector("#quizContent").hidden=true;document.querySelector("#quizResult").hidden=false;
  progress.style.width="100%";document.querySelector("#finalScore").textContent=score;
  document.querySelector("#resultText").textContent=score===5?"Керемет! Негізгі түсініктер мен практикалық стратегияларды жақсы меңгеріпсіз.":score>=3?"Жақсы нәтиже. Кейбір ұғымдарды қайта қарап, практикалық мысалдармен байланыстырсаңыз болады.":"Түсініктер қалыптасуда. Өткен бөлімдерге оралып, негізгі үш модель мен бес қадамды қайта қараңыз.";
 }
});
document.querySelector("#restartQuiz").addEventListener("click",()=>{
 qi=0;score=0;document.querySelector("#quizContent").hidden=false;document.querySelector("#quizResult").hidden=true;render();
});
render();

const options=[...document.querySelectorAll(".scenario-options button")],analyze=document.querySelector("#analyzeAnswer"),scenarioFeedback=document.querySelector("#scenarioFeedback");
let choice=null;
options.forEach(option=>option.addEventListener("click",()=>{
 options.forEach(item=>item.classList.remove("selected"));option.classList.add("selected");choice=option.dataset.answer;analyze.disabled=false;
}));
analyze.addEventListener("click",()=>{
 if(choice==="B")scenarioFeedback.innerHTML="<strong>Ең қолайлы жауап.</strong> Бұл әрекет мәселені нақты бағалауға, ресурстарды анықтауға және әлеуметтік қолдауды пайдалануға мүмкіндік береді.";
 else scenarioFeedback.innerHTML="<strong>Бұл таңдауды қайта ойлап көріңіз.</strong> Дұрыс қадам — жағдайды бағалап, тапсырмаларды басымдық бойынша бөлу және топпен сөйлесу.";
});

document.querySelectorAll('.reference.syllabus a').forEach(link=>link.addEventListener("click",event=>event.preventDefault()));
