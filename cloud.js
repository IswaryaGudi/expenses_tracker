import config from './firebase-config.js';
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
if(config.apiKey){
  const [A,U,D]=await Promise.all(['app','auth','firestore'].map(n=>import(V+n+'.js')));
  const app=A.initializeApp(config), auth=U.getAuth(app);
  const db=D.initializeFirestore(app,{localCache:D.persistentLocalCache()});
  let ref=null, cloud=[], stop=null;
  const local=save, fail=e=>$('amsg').textContent=e.code||e.message;
  $('auth').hidden=false;
  save=()=>{
    local();
    if(!ref)return;
    const has=(list,x)=>list.some(i=>i.id===x.id);
    const add=items.filter(x=>!has(cloud,x)), del=cloud.filter(x=>!has(items,x));
    cloud=[...items];
    if(add.length)D.setDoc(ref,{items:D.arrayUnion(...add)},{merge:true}).catch(fail);
    if(del.length)D.setDoc(ref,{items:D.arrayRemove(...del)},{merge:true}).catch(fail);
  };
  $('budget').addEventListener('change',()=>ref&&D.setDoc(ref,{budget},{merge:true}).catch(fail));
  const go=fn=>()=>{$('amsg').textContent='';fn(auth,$('email').value.trim(),$('pass').value).catch(fail)};
  $('login').onclick=go(U.signInWithEmailAndPassword);
  $('signup').onclick=go(U.createUserWithEmailAndPassword);
  $('reset').onclick=go(async(a,email)=>{await U.sendPasswordResetEmail(a,email);$('amsg').textContent='If that account exists, a reset email is on its way.'});
  if(config.phoneLogin){
    $('phonebox').hidden=false;
    let captcha=null, pending=null;
    $('sendotp').onclick=async()=>{
      let n=$('phone').value.replace(/[\s-]/g,'');
      if(/^\d{10}$/.test(n))n='+91'+n;
      if(!/^\+\d{8,15}$/.test(n)){$('amsg').textContent='Enter a 10-digit mobile number.';return}
      $('amsg').textContent='';$('sendotp').disabled=true;
      try{
        captcha??=new U.RecaptchaVerifier(auth,'captcha',{size:'invisible'});
        pending=await U.signInWithPhoneNumber(auth,n,captcha);
        $('otpbox').hidden=false;$('amsg').textContent='OTP sent.';
      }catch(e){fail(e);captcha?.clear();captcha=null;$('captcha').replaceChildren()}
      $('sendotp').disabled=false;
    };
    $('verify').onclick=()=>pending&&pending.confirm($('otp').value.trim()).catch(fail);
  }
  $('logout').onclick=async()=>{await U.signOut(auth);localStorage.removeItem('expenses');localStorage.removeItem('budget');location.reload()};
  U.onAuthStateChanged(auth,user=>{
    if(stop)stop();
    ref=null;
    $('out').hidden=!!user;$('in').hidden=!user;
    if(!user)return;
    $('who').textContent=user.email||user.phoneNumber;
    const r=D.doc(db,'users',user.uid);
    stop=D.onSnapshot(r,{includeMetadataChanges:true},s=>{
      if(!s.exists()){
        if(!s.metadata.fromCache){
          items.forEach((x,i)=>x.id??=Date.now()+i);
          D.setDoc(r,{items,budget},{merge:true}).catch(fail);
        }
        return;
      }
      ref=r;
      items=s.data().items||[];cloud=[...items];
      budget=s.data().budget||0;$('budget').value=budget||'';
      keep('budget',budget);local();
    },fail);
  });
}
