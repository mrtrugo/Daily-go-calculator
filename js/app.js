(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const store=()=>window.DGStore;
 let page=1,query="",timer;
 const perPage=10;
 const todayLabel=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
 $("#todayLabel").textContent=todayLabel;$("#todayDate").textContent=todayLabel;
 function show(view){$$(".view").forEach(v=>v.classList.toggle("hidden",v.id!==view));$$(".tab").forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="progress")renderHistory();if(view==="food")renderFoods()}
 function render(){
  const d=store().today();$("#waterCount").textContent=d.water;$("#waterBar").style.width=Math.min(100,d.water/8*100)+"%";
  $("#activityCount").textContent=d.activities.length;$("#activityList").innerHTML=d.activities.map(a=>`<li>${escapeHtml(a.name)}</li>`).join("")||'<li class="muted">No activities recorded yet.</li>';
  const counts=["Breakfast","Lunch","Dinner","Snacks"].map(m=>({m,n:d.meals.filter(x=>x.meal===m).length}));
  $("#mealSummary").innerHTML=counts.map(x=>`<div class="meal-box"><strong>${x.n}</strong><span>${x.m}</span></div>`).join("");
  $("#mealEntries").innerHTML=mealMarkup(d.meals);
 }
 function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 function mealMarkup(meals){if(!meals.length)return '<p class="muted small">No food notes yet. Add one from the catalogue.</p>';return ["Breakfast","Lunch","Dinner","Snacks"].map(m=>{const a=meals.filter(x=>x.meal===m);return a.length?`<div class="meal-group"><h4>${m}</h4>${a.map(x=>`<div class="entry"><span>${escapeHtml(x.name)}${x.note?` <span class="muted">— ${escapeHtml(x.note)}</span>`:""}</span><button class="delete-entry" data-delete="${x.id}">Delete</button></div>`).join("")}</div>`:""}).join("")}
 function renderFoods(){const foods=window.DAILY_GO_FOODS.filter(f=>f.name.toLowerCase().includes(query));const max=Math.max(1,Math.ceil(foods.length/perPage));page=Math.min(page,max);const slice=foods.slice((page-1)*perPage,page*perPage);$("#foodResults").innerHTML=slice.map(f=>`<div class="food-item"><div><strong>${escapeHtml(f.name)}</strong><span>${escapeHtml(f.category)} · Food reference</span></div><button class="primary small-btn" data-add="${f.id}">Add</button></div>`).join("")||'<p class="muted">No matching foods. Try another search or add a custom note.</p>';$("#pageLabel").textContent=`Page ${page} of ${max}`;$("#prevPage").disabled=page===1;$("#nextPage").disabled=page===max}
 function renderHistory(){const days=Object.entries(store().get().days).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,14);$("#waterHistory").innerHTML=days.map(([k,d])=>`<div class="history-row"><span>${k}</span><span>${d.water} glasses</span></div>`).join("")||'<p class="muted small">Your hydration history will appear here.</p>';$("#journalHistory").innerHTML=days.map(([k,d])=>`<div class="history-row"><span>${k}</span><span>${d.meals.length} meals · ${d.activities.length} activities</span></div>`).join("")||'<p class="muted small">Your journal history will appear here.</p>'}
 $$(".tab").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));$$("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
 $("#addWater").addEventListener("click",()=>{store().addWater();render()});
 $("#activityForm").addEventListener("submit",e=>{e.preventDefault();const n=store().safeText($("#activityName").value,60);if(!n)return;store().addActivity(n);$("#activityName").value="";render()});
 $("#foodSearch").addEventListener("input",e=>{clearTimeout(timer);timer=setTimeout(()=>{query=e.target.value.trim().toLowerCase();page=1;renderFoods()},250)});
 $("#prevPage").addEventListener("click",()=>{page--;renderFoods()});$("#nextPage").addEventListener("click",()=>{page++;renderFoods()});
 $("#foodResults").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const f=window.DAILY_GO_FOODS.find(x=>x.id===b.dataset.add);if(!f)return;quickAdd(f.name)});
 function quickAdd(name){const meal=prompt("Which meal? Enter Breakfast, Lunch, Dinner or Snacks.");if(!meal)return;const m=meal.trim().toLowerCase();const map={breakfast:"Breakfast",lunch:"Lunch",dinner:"Dinner",snacks:"Snacks"};if(!map[m]){alert("Please enter Breakfast, Lunch, Dinner or Snacks.");return}store().addMeal({name,meal:map[m],note:""});render()}
 $("#customFoodForm").addEventListener("submit",e=>{e.preventDefault();const name=store().safeText($("#customName").value,70);if(!name)return;store().addMeal({name,meal:$("#customMeal").value,note:$("#customNote").value});e.target.reset();render()});
 $("#mealEntries").addEventListener("click",e=>{const b=e.target.closest("[data-delete]");if(!b)return;store().deleteMeal(b.dataset.delete);render()});
 $("#exportBtn").addEventListener("click",()=>{const blob=new Blob([store().export()],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="daily-go-backup.json";a.click();URL.revokeObjectURL(url);$("#backupStatus").textContent="Backup exported."});
 $("#importFile").addEventListener("change",async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>1000000)throw Error("File is larger than 1 MB.");const x=JSON.parse(await f.text());if(!confirm("Restore this backup? Current journal data will be replaced."))return;store().restore(x);$("#backupStatus").textContent="Backup restored successfully.";render()}catch(err){$("#backupStatus").textContent=err.message||"Could not import backup."}finally{e.target.value=""}});
 $("#resetBtn").addEventListener("click",()=>{if(confirm("Delete all Daily Go data from this browser? This cannot be undone.")){store().reset();render();$("#backupStatus").textContent="Local data cleared.";show("dashboard")}});
 const dlg=$("#termsDialog");if(!store().get().acceptedTerms){dlg.showModal()}else{dlg.remove()}
 $("#agreeTerms").addEventListener("change",e=>$("#acceptTerms").disabled=!e.target.checked);
 $("#acceptTerms").addEventListener("click",e=>{if(!$("#agreeTerms").checked){e.preventDefault();return}store().accept();dlg.close();dlg.remove()});
 render();renderFoods();
 if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();