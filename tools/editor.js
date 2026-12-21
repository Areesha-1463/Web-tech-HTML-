"use strict";
const draft=structuredClone(window.IVA_CATALOG || []);
let editing=null;
const form=document.getElementById("editor"), list=document.getElementById("courseList"), message=document.getElementById("statusMessage");
const say=text=>{message.textContent=text;message.hidden=false;};
function render(){
 list.replaceChildren();
 draft.forEach(c=>{
  const button=document.createElement("button");button.type="button";button.className="button button-secondary";button.textContent=c.title;button.addEventListener("click",()=>load(c.id));list.append(button);
 });
}
function load(id){
 const c=draft.find(item=>item.id===id);
 form.reset(); editing=c?.id||null;
 if(c){for(const key of ["id","title","subject","format","age","ageMin","ageMax","icon","color","status","description"])form.elements[key].value=c[key];form.elements.topics.value=c.topics.join("\n");form.elements.featured.checked=!!c.featured;}
 document.getElementById("delete").disabled=!editing;message.hidden=true;
}
form.addEventListener("submit",e=>{
 e.preventDefault();
 const fd=new FormData(form), next=Object.fromEntries(fd.entries());
 next.ageMin=Number(next.ageMin);next.ageMax=Number(next.ageMax);
 if(!Number.isInteger(next.ageMin)||!Number.isInteger(next.ageMax)||next.ageMin<4||next.ageMax>18||next.ageMin>next.ageMax)return say("Choose a valid age range from 4 to 18.");
 if(draft.some(c=>c.id===next.id&&c.id!==editing))return say("Choose a unique ID.");
 if(next.format==="Recorded"&&!["coming-soon","available"].includes(next.status))return say("Choose a recorded-course status.");
 if(next.format!=="Recorded"&&["coming-soon","available"].includes(next.status))return say("Choose a live or enquiry status.");
 if(next.status==="available"&&!/^https:\/\//i.test(window.IVA_CONFIG.learnerPortal||""))return say("Configure a secure authenticated portal in catalog.js before making a recorded course available.");
 next.topics=next.topics.split("\n").map(t=>t.trim()).filter(Boolean);if(!next.topics.length)return say("Add at least one topic.");
 next.featured=fd.has("featured");const ix=draft.findIndex(c=>c.id===editing);
 if(ix===-1)draft.push(next);else draft[ix]=next;
 editing=next.id;render();load(editing);say("Draft saved on this page. Download catalog.js to keep the changes.");
});
document.getElementById("add").addEventListener("click",()=>{load(null);form.elements.id.focus();});
document.getElementById("delete").addEventListener("click",()=>{if(editing&&confirm("Remove this course from your draft?")){const ix=draft.findIndex(c=>c.id===editing);if(ix>=0)draft.splice(ix,1);render();load(null);say("Course removed from the draft. Download catalog.js to keep the changes.");}});
document.getElementById("download").addEventListener("click",()=>{
 const source="// Intl Virtual Academy course catalogue\nwindow.IVA_CONFIG = "+JSON.stringify(window.IVA_CONFIG,null,2)+";\nwindow.IVA_CATALOG = "+JSON.stringify(draft,null,2)+";\n";
 const url=URL.createObjectURL(new Blob([source],{type:"text/javascript"}));const a=document.createElement("a");a.href=url;a.download="catalog.js";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);say("Catalogue downloaded. Replace catalog.js in your project and redeploy.");
});
render();load(draft[0]?.id);
