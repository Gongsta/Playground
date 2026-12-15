"use strict";
const $ = id => document.getElementById(id);
const stage = $("stage");
const key = "practice-v1-"+document.title;
let records = [];
try { records = JSON.parse(localStorage.getItem(key)) || []; } catch {}
function historyView() {
  $("history").replaceChildren();
  for (const record of records.slice(-20).reverse()) {
    const p = document.createElement("p");
    p.textContent = new Date(record.date).toLocaleDateString()+" · "+record.summary;
    $("history").append(p);
  }
  if (!records.length) $("history").textContent = "Your completed practice will appear here.";
}
function save(summary, extra={}) {
  records.push({date:Date.now(), summary, ...extra});
  try { localStorage.setItem(key, JSON.stringify(records)); }
  catch { $("foot").textContent="Storage unavailable. Progress lasts for this visit."; }
  historyView();
}
const seconds = start => Math.max(0,(performance.now()-start)/1000);
const pick = list => list[Math.floor(Math.random()*list.length)];
historyView();
