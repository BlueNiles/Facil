/* Install/offline status, scoped to the current GitHub Pages directory. */
(() => {
 "use strict";
 const $=id=>document.getElementById(id);
 const badge=$("pwa-badge"),status=$("pwa-status"),panel=$("facil-install-panel"),offline=$("pwa-offline-notice");
 if(!badge||!status||!panel)return;
 const install=$("pwa-install"),check=$("pwa-check"),update=$("pwa-update"),instructions=$("pwa-instructions");
 const sw=navigator.serviceWorker,quick=$("pwa-quick-install"),help=$("pwa-platform-help");
 const ua=navigator.userAgent||"",ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 if(help)help.textContent=ios?"On iPhone or iPad, open this site in Safari, tap Share (or More), choose Add to Home Screen, then Add.":/Android/.test(ua)?"On Android, open Chrome, tap ⋮, then Add to Home screen or Install app.":/Macintosh|Mac OS/.test(ua)?"On Mac, use Safari’s File → Add to Dock if available, or the install option in Chrome.": "On Windows or Chromebook, open Chrome or Edge and use Install app in the address bar or browser menu. Some browsers only support a shortcut.";
 let registration=null,deferredPrompt=null,updating=false,checking=false,setupError="";
 const standalone=()=>window.matchMedia?.("(display-mode: standalone)")?.matches||navigator.standalone===true;
 function render(message=""){
  const ready=!!(registration?.active&&sw?.controller),online=navigator.onLine!==false,waiting=!!registration?.waiting;
  badge.textContent=!online?"Offline":ready?"Offline ready":setupError?"Online only":"Preparing";
  badge.dataset.state=!online?"offline":ready?"ready":"pending";
  offline.hidden=online;
  if(!online)offline.textContent=ready?"Offline mode · Saved lessons are available. Live AI and uncached recordings require internet.":"Offline setup may not be complete. Reconnect before relying on saved lessons.";
  install.hidden=standalone();install.textContent=deferredPrompt?"Install Fácil":"Show installation steps";instructions.hidden=standalone();if(quick)quick.hidden=standalone();
  check.hidden=!registration||!online;check.disabled=checking;
  update.hidden=!waiting;update.disabled=updating;
  status.textContent=message||(waiting?"An update is ready. Finish your current lesson or AI chat before reloading.":setupError||(!online?(ready?"Offline lessons are ready.":"Connect to the internet to finish preparing offline lessons."):ready?"Offline course saved on this device. You can install Fácil or return without internet.":"Downloading the offline course. Keep this page open until Offline ready appears."));
 }
 function watch(worker){if(!worker)return;worker.addEventListener("statechange",()=>{if(worker.state==="installed"&&sw.controller){panel.open=true;}if(worker.state==="redundant"&&!sw.controller)setupError="Offline preparation did not complete. Reconnect and reload to retry.";render();});}
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;render();});
 window.addEventListener("appinstalled",()=>{deferredPrompt=null;render("Fácil was installed on this device.");});
 install.addEventListener("click",async()=>{
  if(!deferredPrompt){panel.open=true;instructions.scrollIntoView?.({block:"nearest"});return;}
  const prompt=deferredPrompt;deferredPrompt=null;
  try{await prompt.prompt();const choice=await prompt.userChoice;render(choice.outcome==="accepted"?"Installation requested. Look for Fácil on your device.":"Installation canceled. You can keep using Fácil in your browser.");}catch{render("Use your browser's installation menu instead.");}
 });
 quick?.addEventListener("click",()=>{panel.open=true;install.click();});
 check.addEventListener("click",async()=>{
  if(!registration||checking)return;checking=true;render("Checking for updates…");
  try{await registration.update();render(registration.waiting?"An update is ready.":registration.installing?"Downloading an update…":"No newer version detected.");}catch{render("Could not check for updates. Try again while connected.");}finally{checking=false;check.disabled=false;}
 });
 update.addEventListener("click",()=>{
  if(!registration?.waiting||updating)return;
  if(!window.confirm("Reload Fácil to install the update? Course progress is saved, but any unfinished answer and private AI chat in this tab will be lost."))return;
  updating=true;render("Installing update…");registration.waiting.postMessage({type:"FACIL_ACTIVATE_UPDATE"});
 });
 window.addEventListener("online",()=>render());window.addEventListener("offline",()=>{render();panel.open=true;});
 if(!sw||!window.isSecureContext){setupError="Offline installation is unavailable in this browser or connection. Use the HTTPS site in a supported browser.";render();return;}
 sw.addEventListener("controllerchange",()=>{if(updating){window.location.reload();return;}render();});
 render();
 sw.register("./service-worker.js",{scope:"./",updateViaCache:"none"}).then(reg=>{
  registration=reg;watch(reg.installing);reg.addEventListener("updatefound",()=>watch(reg.installing));render();
  return sw.ready;
 }).then(()=>render()).catch(()=>{setupError="Could not prepare offline lessons. Check the connection, then reload.";render();});
})();
