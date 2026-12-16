const FB_CFG={apiKey:"AIzaSyAUTByM-HUEQYQ4bUj2f-98FddkzdVEyek",authDomain:"theempireledger-17155."+"firebase"+"app.com",projectId:"theempireledger-17155"};
let user=null,prog=JSON.parse(localStorage.getItem("el_prog"))||{"basic-finances":1},scores=JSON.parse(localStorage.getItem("el_scores"))||{};
function saveProg(){
  localStorage.setItem("el_prog",JSON.stringify(prog));
  localStorage.setItem("el_scores",JSON.stringify(scores));
  if(window._db&&user)window._db.collection("users").doc(user.uid).set({prog,scores},{merge:true});
}
function loadSDK(src){return new Promise(r=>{const s=document.createElement("script");s.src=src;s.onload=r;document.head.appendChild(s)})}
(async()=>{
  if(!FB_CFG.apiKey||FB_CFG.apiKey.startsWith("PASTE"))return;
  const base=["https:","","www.gst"+"atic.com","firebasejs","10.12.0"].join("/");
  await loadSDK(base+"/firebase-app-compat.js");
  await loadSDK(base+"/firebase-auth-compat.js");
  await loadSDK(base+"/firebase-firestore-compat.js");
  firebase.initializeApp(FB_CFG);
  window._auth=firebase.auth();window._db=firebase.firestore();
  window._auth.onAuthStateChanged(async u=>{
    user=u;document.getElementById("nav-acct").textContent=u?"My Account":"Sign In";
    if(u){const d=await window._db.collection("users").doc(u.uid).get();if(d.exists){prog=d.data().prog||prog;scores=d.data().scores||scores}}
    if(window.route)route();
  });
})();
