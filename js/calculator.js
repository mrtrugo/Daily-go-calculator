(() => {
  const $ = s => document.querySelector(s);
  const KEY = "daily-go:calculator-profile";
  function calculate({age, sex, heightCm, weightKg, activity, goal}) {
    const bmi = weightKg / Math.pow(heightCm / 100, 2);
    const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
    const tdee = bmr * activity;
    const target = Math.max(1200, Math.round(tdee + goal));
    return {bmi, bmr: Math.round(bmr), tdee: Math.round(tdee), target};
  }
  window.DailyGoCalculator = {calculate};
  function show(r) {
    $("#calcTarget").textContent = r.target.toLocaleString() + " kcal";
    $("#calcTargetLabel").textContent = "Estimated calories per day for your goal.";
    $("#calcBmi").textContent = r.bmi.toFixed(1);
    $("#calcBmr").textContent = r.bmr.toLocaleString() + " kcal/day";
    $("#calcTdee").textContent = r.tdee.toLocaleString() + " kcal/day";
  }
  const form = $("#calcForm");
  if (!form) return;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved) {
      $("#calcAge").value = saved.age; $("#calcSex").value = saved.sex;
      $("#calcHeight").value = saved.heightCm; $("#calcWeight").value = saved.weightKg;
      $("#calcActivity").value = String(saved.activity); $("#calcGoal").value = String(saved.goal);
      show(calculate(saved));
    }
  } catch {}
  form.addEventListener("submit", e => {
    e.preventDefault();
    const profile = {
      age: Number($("#calcAge").value), sex: $("#calcSex").value,
      heightCm: Number($("#calcHeight").value), weightKg: Number($("#calcWeight").value),
      activity: Number($("#calcActivity").value), goal: Number($("#calcGoal").value)
    };
    if (!(profile.age >= 18 && profile.heightCm >= 100 && profile.weightKg >= 30)) return;
    try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch {}
    show(calculate(profile));
  });
})();
