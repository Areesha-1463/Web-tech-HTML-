"use strict";
(() => {
  const catalog = window.IVA_CATALOG || [];
  const config = window.IVA_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  const $ = (id) => document.getElementById(id);
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const colors = new Set(["sky","rose","lavender","mint","gold","peach"]);
  const color = (value) => colors.has(value) ? value : "sky";
  const validAge = (value) => value !== "" && Number.isInteger(Number(value)) && Number(value)>=4 && Number(value)<=18;
  const supportsAge = (course, value) => !validAge(value) || (Number(value)>=course.ageMin && Number(value)<=course.ageMax);
  const ageLabel = c => c.ageMin===c.ageMax ? "Age "+c.ageMin : "Ages "+c.ageMin+"–"+c.ageMax;
  const ageGroup = age => age<=6?"4–6 years":age<=9?"7–9 years":age<=12?"10–12 years":age<=15?"13–15 years":"16–18 years";
  const courseLink = (c) => "course.html?id=" + encodeURIComponent(c.id);
  const bookingLink = (c) => "demo-booking.html?course=" + encodeURIComponent(c.id);
  const whatsAppLink = (message) => "https://wa.me/" + config.whatsapp + "?text=" + encodeURIComponent(message);
  const emailLink = (subject, message) => "mailto:" + config.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  const waitlistMessage = (course) => "Hello Intl Virtual Academy! I am interested in the upcoming recorded course: " + course.title + ". Please let me know when enrolment opens. Thank you!";
  const menuToggle = $("menuToggle");
  const nav = $("mainNav");
  if (menuToggle && nav) {
    const close = () => {
      nav.classList.remove("nav-open");
      menuToggle.setAttribute("aria-expanded","false");
      menuToggle.setAttribute("aria-label","Open navigation");
      menuToggle.textContent = "☰";
    };
    menuToggle.addEventListener("click", () => {
      if (nav.classList.contains("nav-open")) return close();
      nav.classList.add("nav-open");
      menuToggle.setAttribute("aria-expanded","true");
      menuToggle.setAttribute("aria-label","Close navigation");
      menuToggle.textContent = "✕";
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click",close));
    document.addEventListener("keydown", e => { if(e.key === "Escape" && nav.classList.contains("nav-open")) { close(); menuToggle.focus(); } });
  }
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

  const renderCard = (course) => {
    const planned = course.status === "coming-soon";
    return '<article class="course-card"><div class="course-art '+color(course.color)+'"><span class="art-symbol" aria-hidden="true">'+safe(course.icon)+'</span><span class="course-format">'+safe(course.format)+'</span></div><div class="course-content"><div class="course-meta"><span>'+safe(course.subject)+'</span><span>'+safe(ageLabel(course))+'</span></div><h3>'+safe(course.title)+'</h3><p>'+safe(course.description)+'</p>'+(planned?'<div style="margin-bottom:10px"><span class="pill-status">Coming soon</span></div>':'')+'<a class="button-link" href="'+courseLink(course)+'">'+(planned?"Course details & interest list":"View class details")+' <span aria-hidden="true">→</span></a></div></article>';
  };
  document.querySelectorAll("[data-catalog]").forEach(el => {
    const mode=el.dataset.catalog;
    let courses = catalog;
    if(mode==="featured-live") courses = catalog.filter(c => c.featured && c.format !== "Recorded").slice(0,6);
    if(mode==="featured-recorded") courses = catalog.filter(c => c.featured && c.format === "Recorded").slice(0,3);
    if(mode==="recorded") courses = catalog.filter(c => c.format === "Recorded");
    el.innerHTML = courses.length ? courses.map(renderCard).join("") : '<div class="empty">Course details will be announced here.</div>';
  });
  const finder=$("ageFinder");
  if(finder){
    const age=$("finderAge"),subject=$("finderSubject"),preview=$("finderPreview");
    const renderFinder=()=>{
      if(!validAge(age.value)){preview.hidden=true;return;}
      const list=catalog.filter(c=>supportsAge(c,age.value)&&(!subject.value||c.subject===subject.value));
      preview.hidden=false;
      $("finderHeading").textContent="Classes for age "+Number(age.value);
      $("finderCount").textContent=list.length===0?"No courses match this choice yet. Try another subject.":list.length+" matching "+(list.length===1?"course":"courses")+". Showing up to three suggestions.";
      $("finderCourses").innerHTML=list.slice(0,3).map(renderCard).join("");
      $("finderAssessment").href="assessment.html?age="+Number(age.value);
    };
    age.addEventListener("input",renderFinder);subject.addEventListener("change",renderFinder);
    finder.addEventListener("submit",e=>{if(!validAge(age.value)){e.preventDefault();age.reportValidity();}});
    renderFinder();
  }
  const print=$("printChecklist");if(print)print.addEventListener("click",()=>window.print());
  const filters=$("catalogFilters");
  if(filters) {
    const search=$("classSearch"), subject=$("subjectFilter"), format=$("formatFilter"), age=$("ageFilter"), results=$("catalogResults"), count=$("resultsCount");
    const bands=["4-6","7-9","10-12","13-15","16-18"];
    let band=bands.includes(qs.get("ageBand"))?qs.get("ageBand").split("-").map(Number):null;
    if(validAge(qs.get("age")||"")) {age.value=qs.get("age");band=null;}
    age.addEventListener("input",()=>{band=null;});
    const choose = (select,value) => { if([...select.options].some(opt => opt.value===value)) select.value=value; };
    choose(subject,qs.get("subject") || ""); choose(format,qs.get("format") || "");
    search.value=qs.get("q") || "";
    const render = () => {
      const needle = search.value.trim().toLowerCase();
      const selectedAge=age.value;
      if(selectedAge && !validAge(selectedAge)){count.textContent="Enter a whole age between 4 and 18.";results.innerHTML="";return;}
      const levelLink=$("catalogAssessmentLink");if(levelLink)levelLink.href="assessment.html"+(validAge(selectedAge)?"?age="+Number(selectedAge):"");
      const courses = catalog.filter(c => supportsAge(c,selectedAge) && (!band||c.ageMin<=band[1]&&c.ageMax>=band[0]) && (!subject.value || c.subject===subject.value) && (!format.value || c.format===format.value) && [c.title,c.description,c.subject,c.format,...c.topics].join(" ").toLowerCase().includes(needle));
      count.textContent = courses.length + (courses.length === 1 ? " course found" : " courses found") + (validAge(selectedAge)?" for age "+Number(selectedAge):band?" for ages "+band.join("–"):"");
      results.innerHTML = courses.length ? courses.map(renderCard).join("") : '<div class="empty" style="grid-column:1/-1"><h3>No classes match your search.</h3><p>Try another keyword or clear the filters.</p></div>';
    };
    filters.addEventListener("input",render);
    filters.addEventListener("change",render);
    filters.addEventListener("submit",e=>{e.preventDefault();render();});
    filters.addEventListener("reset",e=>{e.preventDefault();search.value="";subject.value="";format.value="";age.value="";band=null;render();});
    render();
  }
  const detail=$("courseDetail");
  if(detail) {
    const course=catalog.find(c=>c.id===qs.get("id"));
    if(!course) {
      detail.innerHTML='<section class="section"><div class="container"><h1>Course not found</h1><p>Explore our catalogue to find an available class.</p><div class="actions" style="margin-top:20px"><a class="button button-primary" href="explore-classes.html">Browse courses</a></div></div></section>';
    } else {
      const planned=course.status==="coming-soon";
      const recorded=course.format==="Recorded";
      const isHttps=(url)=>{try{return new URL(url).protocol==="https:";}catch{return false;}};
      const portal=recorded && !planned && isHttps(config.learnerPortal) ? '<a class="button button-primary" href="'+safe(config.learnerPortal)+'" target="_blank" rel="noopener noreferrer">Open learner portal →</a>' : '';
      const message=waitlistMessage(course);
      const actions=planned ? '<a class="button button-primary" href="'+safe(whatsAppLink(message))+'" target="_blank" rel="noopener noreferrer">Join interest list via WhatsApp →</a><a class="button button-secondary" href="'+safe(emailLink("Recorded course interest",message))+'">Email us</a>' : recorded ? portal || '<p>Contact the academy for secure enrolment information.</p>' : '<a class="button button-primary" href="'+bookingLink(course)+'">Request a free demo →</a><a class="button button-secondary" href="'+safe(whatsAppLink("Hello Intl Virtual Academy! I would like to ask about "+course.title+"."))+'" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>';
      document.title=course.title+" | Intl Virtual Academy";
      detail.innerHTML='<section class="page-hero"><div class="container"><p class="breadcrumbs"><a href="index.html">Home</a> / <a href="'+(recorded?"recorded-courses.html":"explore-classes.html")+'">Courses</a></p><div class="course-meta"><span>'+safe(course.format)+'</span><span>'+safe(course.subject)+'</span></div><h1 style="margin-top:12px">'+safe(course.title)+'</h1><p>'+safe(course.description)+'</p>'+(planned?'<p><span class="pill-status">Coming soon — not yet open for enrolment</span></p>':'')+'</div></section><section class="section"><div class="container detail-grid"><div class="card"><h2>What you can explore</h2><ul>'+course.topics.map(t=>'<li>'+safe(t)+'</li>').join("")+'</ul><h2>Who is this for?</h2><p>'+safe(ageLabel(course))+" ("+safe(course.age)+"). "+(planned?"The final course level, duration and lesson structure will be announced when the course launches.":"We will discuss the learner’s current level and goals before confirming a class.")+'</p></div><aside class="card"><h2>'+(planned?"Express your interest":recorded?"Course access":"Discuss this class")+'</h2><p>'+(planned?"Send a message to join the interest list. We will confirm details when the course is ready. No payment is required.":recorded?"Enrolment and access are handled by the academy’s authenticated learning platform.":"Ask about available teachers, schedule, learning format and fees. A booking is only confirmed after the academy replies.")+'</p><div class="actions">'+actions+'</div></aside></div></section>';
    }
  }
  const booking=$("bookingForm");
  if(booking) {
    const subject=$("subject");
    catalog.filter(c => c.format!=="Recorded").forEach(c => {
      const option = document.createElement("option");
      option.value=c.title;option.textContent=c.title;subject.append(option);
    });
    const course=catalog.find(c=>c.id===qs.get("course") && c.format!=="Recorded");
    if(course) subject.value=course.title;
    if(validAge(qs.get("age")||"")) $("age").value=ageGroup(Number(qs.get("age")));
    if(["One-on-one","Group","Not sure"].includes(qs.get("format"))) $("classType").value=qs.get("format");
    const date=$("demoDate"), now=new Date(), localDate=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
    date.min=localDate;
    booking.addEventListener("submit",e=>{
      e.preventDefault();
      if(!booking.reportValidity()) return;
      const data=new FormData(booking);
      const text = ["Hello Intl Virtual Academy! I'd like to request a free demo.","","Parent/adult learner: "+data.get("name"),"Country / time zone: "+data.get("country"),"Learner age group: "+data.get("age"),"Subject: "+data.get("subject"),"Preferred format: "+data.get("format"),data.get("contact")?"Contact: "+data.get("contact"):"",data.get("date")?"Preferred date: "+data.get("date"):"",data.get("time")?"Preferred local time: "+data.get("time"):"",data.get("message")?"Learning goals: "+data.get("message"):"","Please confirm availability. Thank you!"].filter((x,i)=>x || i===1).join("\n");
      const type=e.submitter?.value || "whatsapp";
      const status=$("formMessage");
      status.hidden=false;
      status.textContent=type==="email"?"Your email draft is ready. Please press Send in your email app.":"Your WhatsApp message is ready. Please press Send in WhatsApp. Your demo is not yet confirmed.";
      if(type==="email") window.location.href=emailLink("Free demo request",text);
      else {
        const link=document.createElement("a");
        link.href=whatsAppLink(text);link.target="_blank";link.rel="noopener noreferrer";link.click();
      }
    });
  }
})();
