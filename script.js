// ---- Utilities ----
const $ = (id)=>document.getElementById(id);

function clamp(n, lo, hi){ return Math.max(lo, Math.min(hi, n)); }

// BMI (กรมอนามัยไทย)
function evalBMI(bmi){
  if (bmi < 18.5) return {label:"น้ำหนักน้อย 🥗", cls:"bg-warn", advice:[
    "เพิ่มพลังงานจากอาหารที่มีโปรตีนคุณภาพ เช่น ไก่ ไข่ เต้าหู้ ถั่วเมล็ดแห้ง",
    "เพิ่มมื้อย่อยและของว่างที่ดีต่อสุขภาพ (เช่น โยเกิร์ต ผลไม้ ถั่ว)",
    "ฝึกเวทเทรนนิง 2–3 วัน/สัปดาห์ เพื่อเพิ่มมวลกล้ามเนื้อ"
  ]};
  if (bmi < 23) return {label:"น้ำหนักปกติ ✅", cls:"bg-good", advice:[
    "คุมสัดส่วนอาหารด้วยจานอาหารสุขภาพ: ผัก 1/2 จาน, โปรตีนไม่ติดมัน 1/4, ข้าวไม่ขัดสี 1/4",
    "กิจกรรมทางกายระดับปานกลางอย่างน้อย 150 นาที/สัปดาห์",
    "งดน้ำตาลหวานจัด และนอนหลับให้พอ 7–8 ชม./คืน"
  ]};
  if (bmi < 25) return {label:"ท้วม ⚠️", cls:"bg-warn", advice:[
    "ลดเครื่องดื่มหวาน ขนมขบเคี้ยว และอาหารทอด",
    "เดินเร็ว/ปั่นจักรยาน/ว่ายน้ำ 150–300 นาที/สัปดาห์ + เวทเทรนนิง 2 วัน/สัปดาห์",
    "เพิ่มผักและโปรตีนไม่ติดมัน ชั่งน้ำหนักทุกสัปดาห์เพื่อติดตามผล"
  ]};
  return {label:"อ้วน 🚫", cls:"bg-bad", advice:[
    "ปรับพลังงานลดลง 300–500 kcal/วัน และเลือกคาร์โบไฮเดรตเชิงซ้อน",
    "กิจกรรมแอโรบิกระดับปานกลางถึงหนัก 200–300 นาที/สัปดาห์ + เวทอย่างน้อย 2 วัน",
    "ปรึกษาแพทย์/นักโภชนาการหากมีโรคประจำตัวหรือควบคุมน้ำหนักยาก"
  ]};
}

// เกณฑ์แรงบีบมือ (กก./น้ำหนักตัว) ตามเพศ-ช่วงอายุ (19–59)
const gripThresholds = {
  male: [
    {min:19,max:24, bands:[{k:"ต่ำมาก",to:0.50},{k:"ต่ำ",to:0.60},{k:"ปานกลาง",to:0.69},{k:"ดี",to:0.79},{k:"ดีมาก",to:Infinity}]},
    {min:25,max:29, bands:[{k:"ต่ำมาก",to:0.51},{k:"ต่ำ",to:0.61},{k:"ปานกลาง",to:0.70},{k:"ดี",to:0.80},{k:"ดีมาก",to:Infinity}]},
    {min:30,max:34, bands:[{k:"ต่ำมาก",to:0.52},{k:"ต่ำ",to:0.61},{k:"ปานกลาง",to:0.70},{k:"ดี",to:0.79},{k:"ดีมาก",to:Infinity}]},
    {min:35,max:39, bands:[{k:"ต่ำมาก",to:0.50},{k:"ต่ำ",to:0.59},{k:"ปานกลาง",to:0.68},{k:"ดี",to:0.77},{k:"ดีมาก",to:Infinity}]},
    {min:40,max:44, bands:[{k:"ต่ำมาก",to:0.41},{k:"ต่ำ",to:0.51},{k:"ปานกลาง",to:0.62},{k:"ดี",to:0.72},{k:"ดีมาก",to:Infinity}]},
    {min:45,max:49, bands:[{k:"ต่ำมาก",to:0.36},{k:"ต่ำ",to:0.49},{k:"ปานกลาง",to:0.60},{k:"ดี",to:0.71},{k:"ดีมาก",to:Infinity}]},
    {min:50,max:54, bands:[{k:"ต่ำมาก",to:0.35},{k:"ต่ำ",to:0.47},{k:"ปานกลาง",to:0.58},{k:"ดี",to:0.68},{k:"ดีมาก",to:Infinity}]},
    {min:55,max:59, bands:[{k:"ต่ำมาก",to:0.34},{k:"ต่ำ",to:0.46},{k:"ปานกลาง",to:0.57},{k:"ดี",to:0.68},{k:"ดีมาก",to:Infinity}]},
  ],
  female: [
    {min:19,max:24, bands:[{k:"ต่ำมาก",to:0.40},{k:"ต่ำ",to:0.48},{k:"ปานกลาง",to:0.55},{k:"ดี",to:0.63},{k:"ดีมาก",to:Infinity}]},
    {min:25,max:29, bands:[{k:"ต่ำมาก",to:0.40},{k:"ต่ำ",to:0.49},{k:"ปานกลาง",to:0.58},{k:"ดี",to:0.67},{k:"ดีมาก",to:Infinity}]},
    {min:30,max:34, bands:[{k:"ต่ำมาก",to:0.42},{k:"ต่ำ",to:0.52},{k:"ปานกลาง",to:0.62},{k:"ดี",to:0.68},{k:"ดีมาก",to:Infinity}]},
    {min:35,max:39, bands:[{k:"ต่ำมาก",to:0.37},{k:"ต่ำ",to:0.45},{k:"ปานกลาง",to:0.54},{k:"ดี",to:0.62},{k:"ดีมาก",to:Infinity}]},
    {min:40,max:44, bands:[{k:"ต่ำมาก",to:0.36},{k:"ต่ำ",to:0.44},{k:"ปานกลาง",to:0.53},{k:"ดี",to:0.61},{k:"ดีมาก",to:Infinity}]},
    {min:45,max:49, bands:[{k:"ต่ำมาก",to:0.35},{k:"ต่ำ",to:0.43},{k:"ปานกลาง",to:0.52},{k:"ดี",to:0.60},{k:"ดีมาก",to:Infinity}]},
    {min:50,max:54, bands:[{k:"ต่ำมาก",to:0.32},{k:"ต่ำ",to:0.39},{k:"ปานกลาง",to:0.46},{k:"ดี",to:0.53},{k:"ดีมาก",to:Infinity}]},
    {min:55,max:59, bands:[{k:"ต่ำมาก",to:0.30},{k:"ต่ำ",to:0.38},{k:"ปานกลาง",to:0.45},{k:"ดี",to:0.51},{k:"ดีมาก",to:Infinity}]},
  ]
};

// เกณฑ์นั่งงอตัวเพศ-อายุ (ซม.)
const sitReachThresholds = {
  male: [
    {min:19,max:24, steps:[{k:"ต่ำมาก",to:1},{k:"ต่ำ",to:8},{k:"ปานกลาง",to:16},{k:"ดี",to:23},{k:"ดีมาก",to:Infinity}]},
    {min:25,max:29, steps:[{k:"ต่ำมาก",to:1},{k:"ต่ำ",to:8},{k:"ปานกลาง",to:15},{k:"ดี",to:22},{k:"ดีมาก",to:Infinity}]},
    {min:30,max:34, steps:[{k:"ต่ำมาก",to:0},{k:"ต่ำ",to:7},{k:"ปานกลาง",to:14},{k:"ดี",to:21},{k:"ดีมาก",to:Infinity}]},
    {min:35,max:39, steps:[{k:"ต่ำมาก",to:-1},{k:"ต่ำ",to:6},{k:"ปานกลาง",to:14},{k:"ดี",to:21},{k:"ดีมาก",to:Infinity}]},
    {min:40,max:44, steps:[{k:"ต่ำมาก",to:-2},{k:"ต่ำ",to:5},{k:"ปานกลาง",to:12},{k:"ดี",to:19},{k:"ดีมาก",to:Infinity}]},
    {min:45,max:49, steps:[{k:"ต่ำมาก",to:-4},{k:"ต่ำ",to:3},{k:"ปานกลาง",to:11},{k:"ดี",to:18},{k:"ดีมาก",to:Infinity}]},
    {min:50,max:54, steps:[{k:"ต่ำมาก",to:-5},{k:"ต่ำ",to:2},{k:"ปานกลาง",to:10},{k:"ดี",to:17},{k:"ดีมาก",to:Infinity}]},
    {min:55,max:59, steps:[{k:"ต่ำมาก",to:-6},{k:"ต่ำ",to:1},{k:"ปานกลาง",to:9},{k:"ดี",to:16},{k:"ดีมาก",to:Infinity}]},
  ],
  female: [
    {min:19,max:24, steps:[{k:"ต่ำมาก",to:4},{k:"ต่ำ",to:12},{k:"ปานกลาง",to:19},{k:"ดี",to:26},{k:"ดีมาก",to:Infinity}]},
    {min:25,max:29, steps:[{k:"ต่ำมาก",to:3},{k:"ต่ำ",to:11},{k:"ปานกลาง",to:18},{k:"ดี",to:25},{k:"ดีมาก",to:Infinity}]},
    {min:30,max:34, steps:[{k:"ต่ำมาก",to:2},{k:"ต่ำ",to:9},{k:"ปานกลาง",to:16},{k:"ดี",to:22},{k:"ดีมาก",to:Infinity}]},
    {min:35,max:39, steps:[{k:"ต่ำมาก",to:0},{k:"ต่ำ",to:7},{k:"ปานกลาง",to:14},{k:"ดี",to:21},{k:"ดีมาก",to:Infinity}]},
    {min:40,max:44, steps:[{k:"ต่ำมาก",to:-2},{k:"ต่ำ",to:5},{k:"ปานกลาง",to:13},{k:"ดี",to:20},{k:"ดีมาก",to:Infinity}]},
    {min:45,max:49, steps:[{k:"ต่ำมาก",to:-2},{k:"ต่ำ",to:5},{k:"ปานกลาง",to:12},{k:"ดี",to:19},{k:"ดีมาก",to:Infinity}]},
    {min:50,max:54, steps:[{k:"ต่ำมาก",to:-3},{k:"ต่ำ",to:3},{k:"ปานกลาง",to:10},{k:"ดี",to:17},{k:"ดีมาก",to:Infinity}]},
    {min:55,max:59, steps:[{k:"ต่ำมาก",to:-4},{k:"ต่ำ",to:3},{k:"ปานกลาง",to:10},{k:"ดี",to:17},{k:"ดีมาก",to:Infinity}]},
  ]
};

function pickBand(val, bands){
  for (let i=0;i<bands.length;i++){
    if (val <= bands[i].to) return bands[i].k;
  }
  return bands[bands.length-1].k;
}

function colorForLevel(level){
  switch(level){
    case "ต่ำมาก": return {cls:"bg-bad", emoji:"🔴"};
    case "ต่ำ": return {cls:"bg-warn", emoji:"🟠"};
    case "ปานกลาง": return {cls:"bg-ok", emoji:"🟡"};
    case "ดี": return {cls:"bg-good", emoji:"🟢"};
    case "ดีมาก": return {cls:"bg-best", emoji:"🌟"};
    default: return {cls:"bg-ok", emoji:"ℹ️"};
  }
}

function adviceGrip(level){
  if(level==="ต่ำมาก"||level==="ต่ำ") return [
    "ฝึกกำลังกล้ามเนื้อมือ แขน และส่วนลำตัวส่วนบน เช่น บีบลูกบอลยาง/ดึงยางยืด/วิดพื้นพิงกำแพง 2–3 วัน/สัปดาห์",
    "เพิ่มโปรตีนคุณภาพ (1.2–1.6 กรัม/กก./วัน) เพื่อซ่อมแซมกล้ามเนื้อ",
    "พักผ่อนให้เพียงพอ หากมีอาการชาหรือปวดเรื้อรังควรปรึกษาแพทย์"
  ];
  if(level==="ปานกลาง") return [
    "รักษาความสม่ำเสมอของการฝึกกำลังและเพิ่มระดับความยากทีละน้อย",
    "ปรับโภชนาการให้สมดุล เน้นโปรตีน ไขมันดี และผักผลไม้"
  ];
  return [
    "ยอดเยี่ยม! รักษาระดับด้วยการฝึกเวท 2 วัน/สัปดาห์และการยืดเหยียด",
    "โภชนาการครบ 5 หมู่ ดื่มน้ำให้เพียงพอ"
  ];
}

function adviceSit(level){
  if(level==="ต่ำมาก"||level==="ต่ำ") return [
    "ยืดเหยียดกล้ามหลังต้นขา สะโพก หลังล่าง 10–15 นาที/วัน เช่น hamstring stretch, hip flexor stretch",
    "ทำ dynamic warm-up ก่อนออกกำลังกาย ลดการนั่งนาน ลุกยืดทุก 45–60 นาที",
    "ระวังท่าก้มโก่งหลังผิดท่า อาจเพิ่มความเสี่ยงปวดหลัง"
  ];
  if(level==="ปานกลาง") return [
    "คงกิจวัตรการยืดเหยียด สลับกับการฝึกความแข็งแรงแกนกลาง (core) 2–3 วัน/สัปดาห์",
  ];
  return [
    "ดีมาก! รักษาความยืดหยุ่นด้วยการยืดเหยียดหลังออกกำลังกายทุกครั้ง",
  ];
}

function renderList(items){
  return "<ul>"+items.map(t=>`<li>${t}</li>`).join("")+"</ul>";
}

function evalGrip(age, gender, gripKg, weight){
  const ratio = gripKg / weight;
  const set = gripThresholds[gender].find(r=>age>=r.min && age<=r.max);
  if(!set) return {ratio, level:"-", info:{cls:"bg-ok",emoji:"ℹ️"}, advice:["ไม่มีเกณฑ์อายุนี้"]};
  const level = pickBand(ratio, set.bands);
  const info = colorForLevel(level);
  return {ratio, level, info, advice: adviceGrip(level)};
}

function evalSitReach(age, gender, cm){
  const set = sitReachThresholds[gender].find(r=>age>=r.min && age<=r.max);
  if(!set) return {level:"-", info:{cls:"bg-ok",emoji:"ℹ️"}, advice:["ไม่มีเกณฑ์อายุนี้"]};
  const level = pickBand(cm, set.steps);
  const info = colorForLevel(level);
  return {level, info, advice: adviceSit(level)};
}

function toFixed(num, d=2){ return Number.isFinite(num) ? num.toFixed(d) : "-"; }

// ---- Form handler ----
document.getElementById("form").addEventListener("submit", (e)=>{
  e.preventDefault();
  const age = +$("age").value;
  const gender = $("gender").value;
  const weight = +$("weight").value;
  const height = +$("height").value;
  const sit = +$("sitReach").value;
  const gripKg = +$("gripKg").value;

  if(!(age>=19 && age<=59)) return alert("อายุจำกัด 19–59 ปี");
  if(!gender) return alert("กรุณาเลือกเพศ");
  if(weight<=0 || height<=0) return alert("กรอกน้ำหนัก/ส่วนสูงให้ถูกต้อง");

  const bmi = weight / Math.pow(height/100, 2);
  const bmiEval = evalBMI(bmi);

  const gripEval = evalGrip(age, gender, gripKg, weight);
  const sitEval = evalSitReach(age, gender, sit);

  const html = `
    <div class="row ${bmiEval.cls}">
      <h3>📏 BMI: ${toFixed(bmi,1)} — <span class="badge ${bmiEval.cls}">${bmiEval.label}</span></h3>
      <p><b>ความหมาย:</b> BMI ใช้ประเมินภาวะโภชนาการ</p>
      <p><b>คำแนะนำ:</b></p>
      ${renderList(bmiEval.advice)}
    </div>

    <div class="row ${gripEval.info.cls}">
      <h3>🤝 แรงบีบมือ: ${toFixed(gripKg,1)} กก. → อัตราส่วน = ${toFixed(gripEval.ratio,2)} — <span class="badge ${gripEval.info.cls}">${gripEval.info.emoji} ${gripEval.level}</span></h3>
      <p><b>ความหมาย:</b> กำลังกล้ามเนื้อช่วงแขน/มือ สะท้อนความแข็งแรงโดยรวม</p>
      <p><b>หากค่าต่ำ:</b> เสี่ยงมวลกล้ามเนื้อน้อย การทรงตัวไม่ดี และบาดเจ็บง่าย</p>
      <p><b>คำแนะนำ:</b></p>
      ${renderList(gripEval.advice)}
    </div>

    <div class="row ${sitEval.info.cls}">
      <h3>🧘 นั่งงอตัวไปข้างหน้า: ${toFixed(sit,1)} ซม. — <span class="badge ${sitEval.info.cls}">${sitEval.info.emoji} ${sitEval.level}</span></h3>
      <p><b>ความหมาย:</b> ความยืดหยุ่นของหลังส่วนล่างและหลังต้นขา</p>
      <p><b>หากค่าต่ำ:</b> เสี่ยงปวดหลังจากการใช้งานผิดท่า และเคลื่อนไหวติดขัด</p>
      <p><b>คำแนะนำ:</b></p>
      ${renderList(sitEval.advice)}
    </div>
  `;

  $("results").innerHTML = html;
});
