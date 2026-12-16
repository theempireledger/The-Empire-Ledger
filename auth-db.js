window.FB_CFG={apiKey:"AIzaSyAUTByM-HUEQYQ4bUj2f-98FddkzdVEyek",authDomain:"theempireledger-17155."+"firebase"+"app.com",projectId:"theempireledger-17155"};
window.user=null;
window.prog=JSON.parse(localStorage.getItem("el_prog"))||{"basic-finances":1};
window.scores=JSON.parse(localStorage.getItem("el_scores"))||{};
window.saveProg=function(){
  localStorage.setItem("el_prog",JSON.stringify(window.prog));
  localStorage.setItem("el_scores",JSON.stringify(window.scores));
  if(window._db&&window.user)window._db.collection("users").doc(window.user.uid).set({prog:window.prog,scores:window.scores},{merge:true});
};
function loadSDK(src){return new Promise(r=>{const s=document.createElement("script");s.src=src;s.onload=r;document.head.appendChild(s)})}
(async()=>{
  const base=["https:","","www.gst"+"atic.com","firebasejs","10.12.0"].join("/");
  await loadSDK(base+"/firebase-app-compat.js");
  await loadSDK(base+"/firebase-auth-compat.js");
  await loadSDK(base+"/firebase-firestore-compat.js");
  firebase.initializeApp(window.FB_CFG);
  window._auth=firebase.auth();window._db=firebase.firestore();
  window._auth.onAuthStateChanged(async u=>{
    window.user=u;
    const nav=document.getElementById("nav-acct");
    if(nav)nav.textContent=u?"My Account":"Sign In";
    if(u){const d=await window._db.collection("users").doc(u.uid).get();if(d.exists){window.prog=d.data().prog||window.prog;window.scores=d.data().scores||window.scores}}
    if(window.route)window.route();
  });
})();
