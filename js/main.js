"use strict";
let pcReady = false;
function tab(name) {
  $("paneSend").classList.toggle("hidden", name !== "send");
  $("panePc").classList.toggle("hidden", name !== "pc");
  $("tabSend").classList.toggle("on", name === "send");
  $("tabPc").classList.toggle("on", name === "pc");
  store.set("recycle_tab", name);
  if (name === "pc" && !pcReady) { pcReady = true; openFolder(false); }
}
$("tabSend").onclick = () => tab("send");
$("tabPc").onclick = () => tab("pc");
initSettings(() => { if (pcReady) remote(); });
initSend();
initPc();
// PC（Chrome/Edge で画面が広い）なら取り込み・確認、スマホなら送信を開く
tab(store.get("recycle_tab") || (window.showDirectoryPicker && innerWidth >= 900 ? "pc" : "send"));
