/* =============================================
   CASE ANALYSIS JS — FINAL WORKING VERSION
   ============================================= */

console.log("CASE JS LOADED", typeof CRIMINAL_DB);

/* ── Crime IPC Map ─────────────────────────── */
const CRIME_IPC_MAP = {
  theft:{ ipc:["IPC 378","IPC 379"], bail:"High", action:"Issue notice, proceed with investigation" },
  robbery:{ ipc:["IPC 390","IPC 392","IPC 397"], bail:"Low", action:"Immediate arrest warrant recommended" },
  burglary:{ ipc:["IPC 445","IPC 457","IPC 380"], bail:"Medium", action:"Secure evidence, request remand" },
  assault:{ ipc:["IPC 351","IPC 352","IPC 323"], bail:"Medium", action:"Medical report mandatory, file FIR" },
  grievous_hurt:{ ipc:["IPC 320","IPC 325","IPC 326"], bail:"Low", action:"Non-bailable warrant" },
  murder:{ ipc:["IPC 302","IPC 300"], bail:"None", action:"Fast-track court filing" },
  attempt_murder:{ ipc:["IPC 307","IPC 308"], bail:"None", action:"Immediate custody" },
  kidnapping:{ ipc:["IPC 359","IPC 363","IPC 364A"], bail:"None", action:"PRIORITY — immediate action" },
  abduction:{ ipc:["IPC 362","IPC 365"], bail:"Low", action:"Issue lookout notice" },
  rape:{ ipc:["IPC 375","IPC 376"], bail:"None", action:"DNA evidence mandatory" },
  sexual_assault:{ ipc:["IPC 354","IPC 354A"], bail:"Low", action:"Victim protection required" },
  domestic_violence:{ ipc:["IPC 498A"], bail:"Medium", action:"Protection order" },
  cyber_fraud:{ ipc:["IPC 420","IT Act 66D"], bail:"Medium", action:"Cyber cell involvement" },
  identity_theft:{ ipc:["IPC 419","IT Act 66C"], bail:"Medium", action:"Digital forensics" },
  hacking:{ ipc:["IT Act 43","IT Act 66"], bail:"Medium", action:"Server seizure" },
  document_forgery:{ ipc:["IPC 463","IPC 468"], bail:"Medium", action:"Forensic analysis" },
  extortion:{ ipc:["IPC 384"], bail:"Low", action:"Immediate arrest" },
  trafficking:{ ipc:["IPC 370"], bail:"None", action:"Rescue operation" },
  terrorism:{ ipc:["UAPA 15"], bail:"None", action:"CLASSIFIED protocol" },
  corruption:{ ipc:["PC Act 7"], bail:"Low", action:"CBI referral" }
};

const FAILURE_PATTERNS = [
  "Insufficient evidence",
  "Witness turned hostile",
  "Procedural errors",
  "Lack of forensic proof",
  "Delayed investigation",
  "Weak prosecution"
];

/* ── Severity Sync ─────────────────────────── */
function syncSeverity(val){
  val = Math.max(1, Math.min(10, parseInt(val)||5));

  const slider = document.getElementById("severitySlider");
  const input  = document.getElementById("severity");

  if (slider) slider.value = val;
  if (input) input.value = val;

  if (slider) {
    const pct = (val-1)/9*100;
    slider.style.background =
      `linear-gradient(to right, var(--cyan) ${pct}%, var(--border-med) ${pct}%)`;
  }
}

/* ── Scan Steps ───────────────────────────── */
const SCAN_STEPS = [
  "PARSING CRIME PARAMETERS…",
  "QUERYING DATABASE…",
  "RUNNING AI MODEL…",
  "MATCHING IPC…",
  "GENERATING OUTPUT…",
  "COMPLETE"
];

/* ── Run Analysis ─────────────────────────── */
function runAnalysis(){
  const crime = document.getElementById("crimeType")?.value;
  const sev   = parseInt(document.getElementById("severity")?.value);

  if(!crime){
    alert("Select crime type");
    return;
  }

  document.getElementById("resultsArea").style.display="none";

  const scan = document.getElementById("aiScanBlock");
  scan.style.display="flex";

  let step = 0;

  const iv = setInterval(()=>{
    if(step < SCAN_STEPS.length){
      document.getElementById("aiScanText").textContent = SCAN_STEPS[step++];
    } else {
      clearInterval(iv);
      scan.style.display="none";
      buildResults(crime, sev);
    }
  }, 400);
}

/* ── Build Results ────────────────────────── */
function buildResults(crime, sev){

  const dbMatches = CRIMINAL_DB.filter(c =>
    c.crimeCode === crime ||
    c.crimeCode.includes(crime) ||
    crime.includes(c.crimeCode)
  );

  const convicted = dbMatches.filter(c=>c.status==="Arrested").length;
  const total = Math.max(dbMatches.length,1);

  const baseRate = Math.round((convicted/total)*100);
  const sevBonus = sev>=8?15:sev>=5?8:0;
  const rate = Math.min(95, baseRate + sevBonus + Math.floor(Math.random()*10));

  const failure = FAILURE_PATTERNS[Math.floor(Math.random()*FAILURE_PATTERNS.length)];
  const ipcData = CRIME_IPC_MAP[crime] || { ipc:["IPC 34"], bail:"Medium", action:"Investigate" };

  const level = sev>=9?"Critical":sev>=7?"High":sev>=4?"Moderate":"Low";

  /* Stats */
  document.getElementById("casesFound").textContent = dbMatches.length;
  document.getElementById("convictionRate").textContent = rate+"%";
  document.getElementById("convictionBar").style.width = rate+"%";
  document.getElementById("failureRisk").textContent = failure;

  /* AI Message */
  document.getElementById("aiMsg").innerHTML = `
    Analysis for <strong>${crime}</strong> (Severity ${sev}/10)<br><br>
    Matches found: <strong>${dbMatches.length}</strong><br>
    Conviction chance: <strong>${rate}%</strong><br>
    Risk: <strong>${failure}</strong><br>
    IPC: <strong>${ipcData.ipc.join(", ")}</strong><br>
    Bail: <strong>${ipcData.bail}</strong><br><br>
    Action: <strong>${ipcData.action}</strong>
  `;

  document.getElementById("aiTimestamp").textContent =
    new Date().toLocaleTimeString();

  /* Charges */
  document.getElementById("ipc").textContent = ipcData.ipc.join(" · ");
  document.getElementById("level").textContent = level;
  document.getElementById("bail").textContent = ipcData.bail;
  document.getElementById("recAction").textContent = ipcData.action;

  /* Matched Criminals */
  const list = document.getElementById("matchedList");
  const box  = document.getElementById("matchedCriminals");

  if(dbMatches.length){
    box.style.display="block";

    list.innerHTML = dbMatches.map(c=>`
      <div class="matched-item">
        <i class='bx bx-user-circle mi-icon'></i>
        <div>
          <div class="mi-name">${c.name}</div>
          <div class="mi-meta">${c.crime} · ${c.lastLocation}</div>
        </div>
        <div class="mi-status">${statusBadge(c.status)}</div>
      </div>
    `).join("");

  } else {
    box.style.display="none";
  }

  document.getElementById("resultsArea").style.display="block";
}

/* ── Status Badge ─────────────────────────── */
function statusBadge(s){
  const cls =
    s==="Wanted" ? "badge-wanted" :
    s==="Arrested" ? "badge-arrested" :
    "badge-invest";

  return `<span class="badge ${cls}">${s}</span>`;
}

/* ── FINAL INIT (FIXED) ───────────────────── */
document.addEventListener("DOMContentLoaded", ()=>{

  syncSeverity(5);

  commonInit(() => {

    console.log("APP READY");

    /* Button Click */
    const btn = document.getElementById("analyzeBtn");
    if (btn) btn.addEventListener("click", runAnalysis);

    /* Slider Sync */
    const slider = document.getElementById("severitySlider");
    const input  = document.getElementById("severity");

    if (slider && input) {
      slider.addEventListener("input", e => syncSeverity(e.target.value));
      input.addEventListener("input", e => syncSeverity(e.target.value));
    }

  });

});