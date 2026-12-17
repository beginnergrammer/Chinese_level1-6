'use strict';

const STORAGE_KEY = 'princess_palae_new_v1';
const state = {
  level: 1, lesson: 'all', view: 'homeView', section: 'say', mode: 'practice', pool: [], index: 0,
  score: 0, mistakes: [], lastSession: null, answerShown: false, answered: false,
  stats: loadStats()
};

function loadStats() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { progress: {}, exams: 0 }; }
  catch { return { progress: {}, exams: 0 }; }
}
function saveStats() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.stats)); }
function el(id) { return document.getElementById(id); }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function currentLevel() { return LEVEL_DATA[state.level]; }
function wordsForLevel() { return currentLevel().words || []; }
function lessonsForLevel() { return LESSON_DATA[state.level] || []; }
function selectedLesson() { return lessonsForLevel().find(l=>String(l.number)===state.lesson); }
function wordsForLesson(lesson) {
  const words=wordsForLevel();
  if(!lesson) return words;
  if(!lesson.first || !lesson.last) return [];
  const first=words.findIndex(w=>w.id===lesson.first);
  const last=words.findIndex(w=>w.id===lesson.last);
  return first>=0 && last>=first ? words.slice(first,last+1) : [];
}
function wordsForSelection() { return wordsForLesson(selectedLesson()); }
function renderLessonSelector() {
  const select=el('lessonSelect');
  const lessons=lessonsForLevel();
  if(state.lesson!=='all' && !selectedLesson()) state.lesson='all';
  select.replaceChildren();
  const add=(value,label)=>{ const opt=document.createElement('option'); opt.value=value; opt.textContent=label; select.appendChild(opt); };
  add('all', 'All lessons · '+wordsForLevel().length+' words');
  lessons.forEach(lesson=>{
    const count=wordsForLesson(lesson).length;
    const status=lesson.status==='missing'?' · unavailable':lesson.status==='partial'?' · partial':'';
    add(String(lesson.number), 'Lesson '+lesson.number+' — '+lesson.title+' · '+count+' words'+status);
  });
  select.value=state.lesson;
  const lesson=selectedLesson();
  const note=lesson?.status==='missing'?'This lesson is missing from the supplied textbook PDF.':
    lesson?.status==='partial'?'Only the available source vocabulary is included for this lesson.':'';
  el('lessonStatus').hidden=!note;
  el('lessonStatus').textContent=note;
}
function shuffle(items) { const a = [...items]; for (let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function showView(id) { document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id)); state.view=id; window.scrollTo({top:0,behavior:'smooth'}); }

function renderHome() {
  el('levelGrid').innerHTML = [1,2,3,4,5,6].map(n => {
    const count = LEVEL_DATA[n].words.length;
    return `<button class="level-tile ${state.level===n?'selected':''}" data-level="${n}"><span>LEVEL ${n}</span><strong>${count ? count+' words' : 'Content pending'}</strong></button>`;
  }).join('');
  renderLessonSelector();
  const level=currentLevel(), words=wordsForSelection();
  el('selectedLevelEyebrow').textContent=`LEVEL ${state.level}`;
  el('selectedLevelTitle').textContent=level.title;
  el('selectedLevelDescription').textContent=level.description;
  el('levelWordCount').textContent=`${words.length} words`;
  el('statWords').textContent=words.length;
  el('statWordsLabel').textContent=state.lesson==='all'?'Words in level':'Words in lesson';
  const mastered=words.filter(w=>(state.stats.progress[w.id]?.correct||0)>=3).length;
  el('statMastered').textContent=mastered;
  el('statExams').textContent=state.stats.exams||0;
  el('levelProgress').style.width=(words.length?mastered/words.length*100:0)+'%';
  const notice=state.level===2?'မှတ်ချက် — Lesson 7 ၏ စာမျက်နှာအချို့နှင့် Lesson 8 ၏ စာမျက်နှာများ မူရင်း PDF တွင် မပါဝင်ပါ။':state.level===6?'မှတ်ချက် — Lesson 8 ၏ မူရင်း Vocabulary စာရင်း မပါဝင်ပါ။ ရရှိနိုင်သော Dialogue နှင့် Review Vocabulary များသာ ထည့်သွင်းထားပါသည်။':'';
  el('dataNotice').hidden=!notice;
  el('dataNotice').textContent=notice;
  document.querySelectorAll('[data-section]').forEach(b=>b.disabled=!words.length);
  el('startAllPractice').disabled=!words.length;
  el('startExam').disabled=!words.length;
}

function startSession(section, mode='practice', pool=null) {
  const source=pool || wordsForSelection();
  if (!source.length) { alert('No vocabulary is available for the selected lesson. Please choose another lesson.'); return; }
  state.section=section; state.mode=mode; state.pool=shuffle(source); state.index=0; state.score=0; state.mistakes=[]; state.answerShown=false; state.answered=false;
  state.lastSession={level:state.level,section,mode,pool:source};
  const lesson=selectedLesson();
  el('workLevel').textContent=lesson?`LEVEL ${state.level} · LESSON ${lesson.number}: ${lesson.title}`:`LEVEL ${state.level}`;
  el('workTitle').textContent=section==='say'?'Say it in Chinese':section==='listen'?'Listen & Remember':section==='meaning'?'What does this mean?':mode==='exam'?'All sections exam':'All sections practice';
  el('workMode').textContent=mode==='exam'?'EXAM MODE':'PRACTICE MODE';
  showView('practiceView'); renderQuestion();
}

function renderQuestion() {
  if (state.index>=state.pool.length) { finishSession(); return; }
  const word=state.pool[state.index];
  state.answerShown=false; state.answered=false;
  el('workCounter').textContent=`Question ${state.index+1} of ${state.pool.length}`;
  el('workProgress').style.width=(state.index/state.pool.length*100)+'%';
  el('feedback').textContent=''; el('answerPanel').hidden=true; el('choiceArea').innerHTML='';
  el('practiceActions').hidden=true; el('ratingActions').hidden=true; el('nextQuestion').hidden=true;
  el('audioButton').hidden=true;
  el('examplePanel').hidden=true;
  el('exampleChinese').textContent=''; el('examplePinyin').textContent=''; el('exampleMeaning').textContent='';
  if (state.mode==='exam') renderExamQuestion(word); else renderPracticeQuestion(word);
}

function renderPracticeQuestion(word) {
  if (state.section==='say') {
    el('questionPrompt').textContent='SAY THIS IN CHINESE'; el('questionText').textContent=word.meaning;
    el('practiceActions').hidden=false; el('revealAnswer').hidden=false;
  } else if (state.section==='listen') {
    el('questionPrompt').textContent='LISTEN AND REMEMBER'; el('questionText').textContent='听一听 · Listen';
    el('audioButton').hidden=false; el('practiceActions').hidden=false; el('revealAnswer').hidden=false;
    setTimeout(()=>speakChinese(word.chinese),250);
  } else {
    el('questionPrompt').textContent='WHAT DOES THIS MEAN?'; el('questionText').textContent=word.chinese;
    el('practiceActions').hidden=false; el('revealAnswer').hidden=false;
  }
}

function renderMeaningChoices(word, exam) {
  const options=makeOptions(word,'meaning');
  el('choiceArea').innerHTML=options.map((w,i)=>`<button class="choice-btn" data-choice="${i}">${escapeHTML(w.meaning)}</button>`).join('');
  el('choiceArea').querySelectorAll('[data-choice]').forEach((b,i)=>b.addEventListener('click',()=>{
    if(state.answered)return; state.answered=true;
    const correct=options[i].id===word.id;
    b.classList.add(correct?'correct-choice':'wrong-choice');
    if(!correct){const right=el('choiceArea').querySelector(`[data-choice="${options.findIndex(x=>x.id===word.id)}"]`);right?.classList.add('correct-choice');}
    if(exam){recordAnswer(word,correct); el('feedback').textContent=correct?'Correct!':'Not quite. The correct meaning is shown above.'; el('nextQuestion').hidden=false;}
    else { recordAnswer(word,correct); el('answerPanel').hidden=false; fillAnswer(word); el('feedback').textContent=correct?'မှန်ပါတယ်! တော်တယ် 🤍':'ပြန်မှတ်ထားနော် 🤍'; el('nextQuestion').hidden=false; }
  }));
}

function renderExamQuestion(word) {
  el('practiceActions').hidden=true;
  if (state.section==='say') {
    el('questionPrompt').textContent='CHOOSE THE CORRECT CHINESE WORD'; el('questionText').textContent=word.meaning;
    const options=makeOptions(word,'chinese');
    el('choiceArea').innerHTML=options.map((w,i)=>`<button class="choice-btn chinese-choice" data-choice="${i}">${escapeHTML(w.chinese)}<small>${escapeHTML(w.pinyin)}</small></button>`).join('');
    bindExamChoices(options,word);
  } else if (state.section==='listen') {
    el('questionPrompt').textContent='LISTEN AND CHOOSE THE CHINESE WORD'; el('questionText').textContent='听一听 · Listen';
    el('audioButton').hidden=false; setTimeout(()=>speakChinese(word.chinese),250);
    const options=makeOptions(word,'chinese');
    el('choiceArea').innerHTML=options.map((w,i)=>`<button class="choice-btn chinese-choice" data-choice="${i}">${escapeHTML(w.chinese)}<small>${escapeHTML(w.pinyin)}</small></button>`).join('');
    bindExamChoices(options,word);
  } else {
    el('questionPrompt').textContent='CHOOSE THE CORRECT MEANING'; el('questionText').textContent=word.chinese;
    renderMeaningChoices(word,true);
  }
}

function makeOptions(correct,kind) {
  // Only use vocabulary in the selected session; identical answers are ambiguous.
  const key=w=>String(w[kind]).normalize('NFC').trim();
  const seen=new Set([key(correct)]), others=[];
  for(const word of shuffle(state.pool)){
    const value=key(word);
    if(seen.has(value)) continue;
    seen.add(value); others.push(word);
    if(others.length===3) break;
  }
  return shuffle([correct,...others]);
}
function bindExamChoices(options,word) {
  el('choiceArea').querySelectorAll('[data-choice]').forEach((b,i)=>b.addEventListener('click',()=>{
    if(state.answered)return;state.answered=true;const ok=options[i].id===word.id;
    b.classList.add(ok?'correct-choice':'wrong-choice');
    if(!ok)el('choiceArea').querySelector(`[data-choice="${options.findIndex(x=>x.id===word.id)}"]`)?.classList.add('correct-choice');
    recordAnswer(word,ok);el('feedback').textContent=ok?'Correct!':'Incorrect';el('nextQuestion').hidden=false;
  }));
}
function fillAnswer(word){el('answerChinese').textContent=word.chinese;el('answerPinyin').textContent=word.pinyin;el('answerMeaning').textContent=word.meaning;}
function revealPracticeAnswer(){const word=state.pool[state.index];state.answerShown=true;el('answerPanel').hidden=false;fillAnswer(word);el('practiceActions').hidden=true;el('ratingActions').hidden=false;}
// Example sentences appear only after a self-rated forgotten word.
function showForgottenExample(word) {
  const example=EXAMPLE_DATA[word.id];
  const panel=el('examplePanel');
  if(!example){panel.hidden=true;return;}
  const container=el('exampleChinese');
  container.replaceChildren();
  // Highlight the vocabulary in ordinary words and discontinuous grammar frames.
  const pieces=word.chinese.split('…').filter(Boolean).flatMap(x=>x.split('/')).filter(Boolean);
  const escapeRegex=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pattern=pieces.length?new RegExp('('+pieces.map(escapeRegex).join('|')+')','g'):null;
  const parts=pattern?example.chinese.split(pattern):[example.chinese];
  parts.forEach(part=>{
    if(!part)return;
    if(pieces.includes(part)){
      const mark=document.createElement('mark');mark.textContent=part;container.appendChild(mark);
    }else container.appendChild(document.createTextNode(part));
  });
  el('examplePinyin').textContent=example.pinyin;
  el('exampleMeaning').textContent=example.meaning;
  panel.hidden=false;
}
function ratePractice(correct){
  if(state.mode!=='practice'||!state.answerShown||state.answered)return;
  const word=state.pool[state.index];
  if(!word)return;
  state.answered=true;
  recordAnswer(word,correct);
  if(correct){nextQuestion();return;}
  // Do not advance until the learner has had time to read the contextual example.
  el('ratingActions').hidden=true;
  el('feedback').textContent='ပြန်မှတ်ထားနော် 🤍';
  showForgottenExample(word);
  el('nextQuestion').hidden=false;
}
function recordAnswer(word,correct){if(correct)state.score++;else if(!state.mistakes.some(w=>w.id===word.id))state.mistakes.push(word);}
function nextQuestion(){state.index++;renderQuestion();}

function speakChinese(text) {
  if(!('speechSynthesis' in window)){el('feedback').textContent='Audio playback is not supported in this browser.';return;}
  window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='zh-CN';utterance.rate=0.82;utterance.pitch=1;window.speechSynthesis.speak(utterance);
}
function finishSession(){
  const total=state.pool.length;const pct=total?Math.round(state.score/total*100):0;
  if(state.mode==='practice'){
    state.pool.forEach(w=>{const p=state.stats.progress[w.id]||(state.stats.progress[w.id]={correct:0,wrong:0});if(!state.mistakes.some(m=>m.id===w.id))p.correct++;else p.wrong++;});
  } else {state.stats.exams=(state.stats.exams||0)+1;}
  saveStats();
  el('resultTitle').textContent=state.mode==='exam'?'Exam completed':'Practice completed';
  el('resultScore').textContent=state.score;el('resultTotal').textContent=total;
  el('resultMessage').textContent=pct===100?'Perfect score! ပုလဲလေး တော်လိုက်တာ 🤍':pct>=70?'Great work! Keep practising to improve.':pct>=50?'Good effort. Review the words you missed.':'Keep going. A little practice every day makes a difference.';
  el('mistakeBlock').hidden=!state.mistakes.length;
  el('mistakeList').innerHTML=state.mistakes.map(w=>`<div class="mistake-row"><strong>${escapeHTML(w.chinese)}</strong><span>${escapeHTML(w.pinyin)}</span><small>${escapeHTML(w.meaning)}</small></div>`).join('');
  el('reviewMistakes').onclick=()=>startSession(state.section,'practice',state.mistakes);
  el('tryAgain').onclick=()=>startSession(state.section,state.mode,state.lastSession?.pool);
  renderHome();showView('resultView');
}

// UI events
el('levelGrid').addEventListener('click',e=>{const b=e.target.closest('[data-level]');if(!b)return;const nextLevel=Number(b.dataset.level);if(nextLevel!==state.level){state.level=nextLevel;state.lesson='all';}renderHome();});
el('lessonSelect').addEventListener('change',e=>{state.lesson=e.target.value;renderHome();});
document.querySelectorAll('[data-section]').forEach(b=>b.addEventListener('click',()=>startSession(b.dataset.section,'practice')));
el('startAllPractice').addEventListener('click',()=>startSession('all','practice'));
el('startExam').addEventListener('click',()=>startSession('all','exam'));
document.querySelectorAll('[data-go-home]').forEach(b=>b.addEventListener('click',()=>{renderHome();showView('homeView');}));
el('revealAnswer').addEventListener('click',revealPracticeAnswer);
el('markWrong').addEventListener('click',()=>ratePractice(false));
el('markCorrect').addEventListener('click',()=>ratePractice(true));
el('nextQuestion').addEventListener('click',()=>{if(state.answered&&!el('nextQuestion').hidden)nextQuestion();});
el('audioButton').addEventListener('click',()=>speakChinese(state.pool[state.index]?.chinese||''));
el('exampleAudio').addEventListener('click',()=>{
  if(state.mode!=='practice'||el('examplePanel').hidden)return;
  const example=EXAMPLE_DATA[state.pool[state.index]?.id];
  if(example)speakChinese(example.chinese);
});

// The combined session cycles through the three learning styles.
const originalRenderQuestion=renderQuestion;
renderQuestion=function(){
  if(state.section==='all'){
    const phase=state.index%3;state.activeSection=['say','listen','meaning'][phase];
    const saved=state.section;state.section=state.activeSection;originalRenderQuestion();state.section=saved;
  }else originalRenderQuestion();
};

renderHome();
