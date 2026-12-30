(() => {
 const KEY="daily-go:v1";
 const blank=()=>({version:1,days:{},acceptedTerms:false});
 const valid=(x)=>x&&typeof x==="object"&&!Array.isArray(x)&&x.version===1&&x.days&&typeof x.days==="object"&&!Array.isArray(x.days);
 function load(){try{const raw=localStorage.getItem(KEY);if(!raw)return blank();const x=JSON.parse(raw);return valid(x)?x:blank()}catch{return blank()}}
 let data=load();
 function save(){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch{return false}}
 function day(date=new Date()){return date.toLocaleDateString("en-CA")}
 function today(){const k=day();if(!data.days[k])data.days[k]={water:0,meals:[],activities:[]};return data.days[k]}
 function safeText(v,max=120){return String(v??"").replace(/[<>]/g,"").trim().slice(0,max)}
 window.DGStore={get:()=>data,save,today,day,safeText,accept(){data.acceptedTerms=true;save()},addWater(){today().water=Math.min(99,today().water+1);save()},addMeal(m){today().meals.push({id:crypto.randomUUID(),name:safeText(m.name,70),meal:safeText(m.meal,20),note:safeText(m.note,120),created:Date.now()});save()},deleteMeal(id){today().meals=today().meals.filter(x=>x.id!==id);save()},addActivity(n){today().activities.push({id:crypto.randomUUID(),name:safeText(n,60),created:Date.now()});save()},reset(){data=blank();localStorage.removeItem(KEY)},export(){return JSON.stringify(data,null,2)},restore(x){if(!valid(x)||JSON.stringify(x).length>1000000)throw Error("This backup is invalid or too large.");for(const [k,d] of Object.entries(x.days)){if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||!d||!Array.isArray(d.meals)||!Array.isArray(d.activities)||!Number.isInteger(d.water)||d.water<0||d.water>99)throw Error("Backup contains invalid journal data.");if(d.meals.length>500||d.activities.length>500)throw Error("Backup contains too many entries.");for(const m of d.meals)if(!m||typeof m.name!=="string"||typeof m.meal!=="string")throw Error("Backup contains an invalid food entry.");for(const a of d.activities)if(!a||typeof a.name!=="string")throw Error("Backup contains an invalid activity.");}data={version:1,days:x.days,acceptedTerms:true};if(!save())throw Error("Could not save the backup in this browser.")}};
})();