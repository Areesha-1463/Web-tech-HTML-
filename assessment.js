"use strict";
(() => {
  // A small, original, age-banded learning snapshot. It is not a standardised test.
  const q=(area,prompt,options,correct,explanation)=>({area,prompt,options,correct,explanation});
  const bands=[
    {min:4,max:6,questions:[
      q("Maths","How many stars are here? ★ ★ ★ ★",["3","4","5"],1,"There are four stars."),
      q("Maths","You have 2 apples. You get 1 more. How many apples do you have?",["2","3","4"],1,"Two plus one is three."),
      q("Maths","Which number is bigger?",["2","5","1"],1,"Five is greater than two and one."),
      q("English","Which word starts with the letter B?",["Cat","Ball","Sun"],1,"Ball starts with B."),
      q("English","Which word names an animal?",["Dog","Cup","Table"],0,"A dog is an animal."),
      q("English","Which word is the opposite of hot?",["Big","Red","Cold"],2,"Cold means the opposite of hot."),
      q("Reasoning","What comes next? Circle, square, circle, square, …",["Triangle","Square","Circle"],2,"The pattern alternates circle and square."),
      q("Reasoning","Which one does not belong with the others?",["Apple","Shoe","Banana"],1,"Apples and bananas are fruits; a shoe is not."),
      q("Reasoning","Which thing would you use to keep dry in the rain?",["Umbrella","Spoon","Pencil"],0,"An umbrella helps keep the rain off you.")
    ]},
    {min:7,max:9,questions:[
      q("Maths","What is 37 + 24?",["51","61","71"],1,"37 + 20 = 57, then + 4 = 61."),
      q("Maths","There are 4 bags with 3 marbles in each. How many marbles are there?",["7","10","12"],2,"Four groups of three is 4 × 3 = 12."),
      q("Maths","Which fraction means one half?",["1/3","1/2","2/3"],1,"One half is one of two equal parts."),
      q("English","Choose the correct sentence.",["She likes books.","She like books.","She liking books."],0,"With 'she' in the present tense, use 'likes'."),
      q("English","Read: 'Ali packed his bag because he was going to school.' Why did Ali pack his bag?",["To go to sleep","To go to school","To eat lunch"],1,"The sentence says he was going to school."),
      q("English","Which word has a similar meaning to happy?",["Angry","Quiet","Glad"],2,"Glad and happy have similar meanings."),
      q("Reasoning","What comes next? 2, 4, 6, 8, …",["9","10","12"],1,"Each number increases by two."),
      q("Reasoning","If all triangles have three sides, which shape must have three sides?",["A square","A circle","A triangle"],2,"The statement says all triangles have three sides."),
      q("Reasoning","Mina is older than Sara. Sara is older than Noor. Who is youngest?",["Mina","Sara","Noor"],2,"Noor is younger than Sara, who is younger than Mina.")
    ]},
    {min:10,max:12,questions:[
      q("Maths","What is 3/4 of 20?",["12","15","18"],1,"20 ÷ 4 = 5; 5 × 3 = 15."),
      q("Maths","A notebook costs 8 dirhams. What is the cost of 6 notebooks?",["14","42","48"],2,"8 × 6 = 48."),
      q("Maths","A rectangle is 9 cm long and 4 cm wide. What is its area?",["26 cm²","36 cm²","40 cm²"],1,"Area equals length × width: 9 × 4 = 36 cm²."),
      q("English","Which sentence uses the correct past tense?",["They go yesterday.","They went yesterday.","They going yesterday."],1,"'Went' is the past tense of 'go'."),
      q("English","Read: 'The garden was dry after weeks without rain, so Amina watered the plants.' What caused Amina to water the plants?",["The soil was dry.","It had rained a lot.","The plants were already watered."],0,"The garden was dry because it had not rained."),
      q("English","Which word is closest in meaning to 'observe'?",["Ignore","Imagine","Watch carefully"],2,"To observe is to watch or notice carefully."),
      q("Reasoning","Complete the pattern: 3, 6, 12, 24, …",["27","36","48"],2,"Each term is double the previous term."),
      q("Reasoning","A recipe serves 2 people. You need to serve 6 people. How should you change every ingredient amount?",["Double it","Multiply it by 3","Add 6"],1,"Six is three times two, so triple each ingredient."),
      q("Reasoning","A code moves a character forward 2 steps, then repeats that action 4 times in total. How many steps does it move?",["6","8","10"],1,"Four repetitions of two steps give 8 steps.")
    ]},
    {min:13,max:15,questions:[
      q("Maths","Solve for x: 3x + 5 = 20.",["3","5","8"],1,"Subtract 5 to get 3x = 15, then divide by 3."),
      q("Maths","A 120-dirham item is reduced by 25%. What is the sale price?",["30 dirhams","90 dirhams","95 dirhams"],1,"25% of 120 is 30; 120 − 30 = 90."),
      q("Maths","What is the mean of 6, 8, 10 and 12?",["8","9","10"],1,"(6 + 8 + 10 + 12) ÷ 4 = 9."),
      q("English","Choose the correctly punctuated sentence.",["Although it was late we continued studying.","Although, it was late we continued studying.","Although it was late, we continued studying."],2,"Use a comma after the introductory dependent clause."),
      q("English","Read: 'The team revised its plan after the first experiment failed, showing that mistakes can lead to discoveries.' What is the main idea?",["Failure can help improve a plan.","Experiments should never fail.","Teams cannot change plans."],0,"The team used a mistake as a chance to improve."),
      q("English","Which option expresses an opinion?",["Water freezes at 0°C under standard pressure.","The lesson lasted 45 minutes.","Science is the most enjoyable subject."],2,"Enjoyment is a personal judgement, not a measurable fact."),
      q("Reasoning","Find the next number: 1, 4, 9, 16, 25, …",["30","36","40"],1,"The terms are consecutive square numbers: 6² = 36."),
      q("Reasoning","A program checks whether a number is greater than 10. What happens when the number is exactly 10?",["The condition is false.","The condition is true.","The number is changed to 11."],0,"Greater than excludes a number equal to 10."),
      q("Reasoning","Every member of a club wears a blue badge. Layla wears a blue badge. Can we conclude she is a club member?",["Yes, always","No, never","Not necessarily"],2,"Other people may wear blue badges, so the badge alone does not prove membership.")
    ]},
    {min:16,max:18,questions:[
      q("Maths","If f(x) = 2x² − 3, what is f(4)?",["13","29","61"],1,"2 × 4² − 3 = 32 − 3 = 29."),
      q("Maths","A bag has 3 red and 7 blue counters. One is selected at random. What is the probability it is red?",["3/7","3/10","7/10"],1,"There are 3 favourable outcomes out of 10 counters."),
      q("Maths","A line passes through (1, 3) and (5, 11). What is its slope?",["1/2","2","4"],1,"Slope = (11 − 3) ÷ (5 − 1) = 8/4 = 2."),
      q("English","Which sentence is most appropriate in a formal academic report?",["The results were kind of weird.","The results differed from the initial prediction.","We got some random stuff."],1,"The second option is precise and uses a formal register."),
      q("English","Read: 'The survey included only 20 participants from one school. The authors advised caution when applying the findings to all teenagers.' Why did the authors advise caution?",["The sample might not represent all teenagers.","The survey included too many schools.","Teenagers cannot answer surveys."],0,"A small sample from one school may not represent the wider population."),
      q("English","Which transition best introduces a contrasting idea?",["Therefore","Furthermore","However"],2,"'However' signals contrast."),
      q("Reasoning","A study finds that students who sleep longer tend to score higher. Does this alone prove that longer sleep caused the higher scores?",["Yes","No; other variables may contribute.","Yes, if the study is interesting."],1,"An association alone does not establish causation."),
      q("Reasoning","A programme starts with total = 0. It adds each number in the list [2, 4, 6] to total. What is the final total?",["6","10","12"],2,"Adding 2 + 4 + 6 gives 12."),
      q("Reasoning","If the claim 'All A are B' is true, which statement must also be true?",["All B are A.","No A are B.","Any item that is A is also B."],2,"The original claim directly implies that any A is a B.")
    ]}
  ];
  const $=id=>document.getElementById(id);
  const form=$("assessmentForm");if(!form)return;
  const safe=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const validAge=v=>v!==""&&Number.isInteger(Number(v))&&Number(v)>=4&&Number(v)<=18;
  const setup=$("assessmentSetup"),quiz=$("assessmentQuiz"),result=$("assessmentResult"),ageInput=$("assessmentAge");
  const initial=new URLSearchParams(location.search).get("age");
  if(validAge(initial??""))ageInput.value=initial;
  let age=0,questions=[],answers=[],index=0;
  const switchTo=show=>{[setup,quiz,result].forEach(el=>el.hidden=el!==show);};
  const choose=(q,ans)=>ans===q.options.length?"Not sure":q.options[ans];
  function renderQuestion(){
    const item=questions[index];
    $("quizArea").textContent=item.area;
    $("quizCounter").textContent="Question "+(index+1)+" of "+questions.length;
    $("quizProgress").value=index+1;
    $("quizProgress").max=questions.length;
    $("quizQuestion").textContent=item.prompt;
    $("quizOptions").innerHTML='<legend class="sr-only">Choose an answer</legend>'+[...item.options,"Not sure"].map((option,i)=>'<label class="answer-option"><input type="radio" name="answer" value="'+i+'"'+(answers[index]===i?' checked':'')+'><span>'+safe(option)+'</span></label>').join("");
    $("quizBack").disabled=index===0;
    $("quizNext").textContent=index===questions.length-1?"See my learning snapshot":"Next question";
    $("quizHint").textContent="";
    $("quizQuestion").focus();
  }
  function restart(){
    questions=[];answers=[];index=0;switchTo(setup);ageInput.focus();
  }
  form.addEventListener("submit",e=>{
    e.preventDefault();if(!validAge(ageInput.value)){ageInput.reportValidity();return;}
    age=Number(ageInput.value);
    questions=bands.find(b=>age>=b.min&&age<=b.max).questions;
    answers=Array(questions.length).fill(null);index=0;switchTo(quiz);renderQuestion();
  });
  $("quizOptions").addEventListener("change",e=>{
    if(e.target.name==="answer"){answers[index]=Number(e.target.value);$("quizHint").textContent="";}
  });
  $("quizForm").addEventListener("submit",e=>{
    e.preventDefault();
    if(answers[index]===null){$("quizHint").textContent="Choose an answer or select Not sure.";return;}
    if(index<questions.length-1){index++;renderQuestion();}else showResult();
  });
  $("quizBack").addEventListener("click",()=>{if(index>0){index--;renderQuestion();}});
  $("quizRestart").addEventListener("click",()=>{if(confirm("Start again? Your current answers will be cleared."))restart();});
  $("resultRestart").addEventListener("click",restart);
  function showResult(){
    const areas=["Maths","English","Reasoning"];
    const scores=areas.map(area=>({area,correct:questions.reduce((n,q,i)=>n+Number(q.area===area&&answers[i]===q.correct),0)}));
    const total=scores.reduce((n,x)=>n+x.correct,0);
    $("resultSummary").textContent="Age "+age+" • "+total+" of "+questions.length+" questions answered correctly. Here is a snapshot of the skills covered by this check.";
    $("resultSkills").innerHTML=scores.map(s=>'<div class="result-skill"><div class="result-skill-header"><strong>'+s.area+'</strong><strong>'+s.correct+' / 3</strong></div><div class="result-bar" role="meter" aria-label="'+s.area+' answers correct" aria-valuemin="0" aria-valuemax="3" aria-valuenow="'+s.correct+'"><span style="width:'+(s.correct/3*100)+'%"></span></div><p>'+(s.correct===3?"Your child answered all three questions in this set correctly.":s.correct===2?"Review the missed question and practise related skills.":"Consider revisiting these skills with guidance, at your child’s own pace.")+'</p></div>').join("");
    const suitable=(window.IVA_CATALOG||[]).filter(c=>age>=c.ageMin&&age<=c.ageMax&&c.format==="Live");
    // Suggest existing live classes based on the question areas and age. Never assert placement.
    const preferred=scores.slice().sort((a,b)=>a.correct-b.correct).flatMap(s=>s.area==="Maths"?["maths","school-support"]:s.area==="English"?["english","languages"]:["scratch","python","creative"]);
    const recommendations=[...new Map([...preferred.map(id=>suitable.find(c=>c.id===id)).filter(Boolean),...suitable].map(c=>[c.id,c])).values()].slice(0,3);
    $("resultRecommendations").innerHTML=recommendations.map(c=>'<a class="result-course" href="course.html?id='+encodeURIComponent(c.id)+'"><span><strong>'+safe(c.title)+'</strong><small>Live • Ages '+c.ageMin+'–'+c.ageMax+'</small></span><span aria-hidden="true">→</span></a>').join("");
    $("resultCourses").href="explore-classes.html?age="+age;
    $("resultDemo").href="demo-booking.html?age="+age;
    $("resultReview").innerHTML=questions.map((q,i)=>'<div class="review-item"><strong>'+safe(q.prompt)+'</strong><p class="'+(answers[i]===q.correct?"review-correct":"review-practice")+'">'+(answers[i]===q.correct?"Correct":"Review")+' · Your answer: '+safe(choose(q,answers[i]))+'</p><p><strong>Answer:</strong> '+safe(q.options[q.correct])+'. '+safe(q.explanation)+'</p></div>').join("");
    switchTo(result);result.focus();
  }
})();
