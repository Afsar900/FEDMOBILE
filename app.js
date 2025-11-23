
// Simple navigation + interactions for the Federal Rewards UI
document.addEventListener('DOMContentLoaded', function(){
  const splash = document.getElementById('splash');
  const app = document.getElementById('app');
  const pages = document.querySelectorAll('.page');
  const toButtons = document.querySelectorAll('[data-to]');

  function showPage(id){
    pages.forEach(p=> p.classList.remove('active'));
    const target = document.getElementById(id);
    if(target){
      target.classList.add('active');
      // scrollTop if needed
      window.scrollTo({top:0,behavior:'smooth'});
    }
  }

  // wire nav buttons
  toButtons.forEach(btn=>{
    btn.addEventListener('click', ()=> showPage(btn.dataset.to));
  });

  // splash timeout
  setTimeout(()=> {
    splash.classList.add('hidden');
    app.classList.remove('hidden');
    // show home page explicitly
    showPage('home');
  }, 1800);

  // simple login flow: after login -> txn page
  const loginForm = document.getElementById('loginForm');
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    // simple validation already enforced by required attributes
    showPage('txn');
  });

  // txn form -> show OTP
  const txnForm = document.getElementById('txnForm');
  txnForm.addEventListener('submit', function(e){
    e.preventDefault();
    showPage('otp');
    startResendTimer();
  });

  // OTP behavior: auto advance, paste support
  const otpInputs = Array.from(document.querySelectorAll('.otp-box'));
  otpInputs.forEach((input, idx) => {
    input.addEventListener('input', (e)=>{
      const val = input.value.replace(/\D/g,'');
      input.value = val;
      if(val && idx < otpInputs.length-1) otpInputs[idx+1].focus();
    });
    input.addEventListener('keydown', (e)=>{
      if(e.key === 'Backspace' && !input.value && idx>0){
        otpInputs[idx-1].focus();
      }
    });
    input.addEventListener('paste', (e)=>{
      e.preventDefault();
      const paste = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g,'').slice(0,6);
      for(let i=0;i<paste.length;i++){
        if(otpInputs[i]) otpInputs[i].value = paste[i];
      }
    });
  });

  document.getElementById('verifyOtpBtn').addEventListener('click', function(){
    // collect OTP
    const otp = otpInputs.map(i=>i.value).join('');
    if(otp.length === 6){
      alert('OTP Verified (demo) — OTP: ' + otp);
      showPage('home');
    } else {
      // shake animation
      shakeElement(document.querySelector('#otp .card'));
    }
  });

  // registration flow
  document.getElementById('reg1').addEventListener('submit', function(e){
    e.preventDefault();
    showPage('register-step2');
  });
  document.getElementById('reg2').addEventListener('submit', function(e){
    e.preventDefault();
    showPage('register-step3');
  });
  document.getElementById('pinForm').addEventListener('submit', function(e){
    e.preventDefault();
    alert('Registration complete (demo).');
    showPage('home');
  });

  // simple shake helper
  function shakeElement(el){
    el.style.animation = 'shake .45s';
    setTimeout(()=> el.style.animation = '', 500);
  }

  // resend timer
  let resendInterval;
  function startResendTimer(){
    let t = 30;
    const el = document.getElementById('resendTimer');
    el.textContent = 'Resend OTP in 00:' + String(t).padStart(2,'0');
    clearInterval(resendInterval);
    resendInterval = setInterval(()=>{
      t--;
      if(t<=0){
        el.textContent = 'Resend OTP';
        clearInterval(resendInterval);
      } else {
        el.textContent = 'Resend OTP in 00:' + String(t).padStart(2,'0');
      }
    },1000);
  }

});
