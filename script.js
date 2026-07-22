// Loading screen sequence — fixed few-second duration
const fill = document.getElementById('loaderFill');
const pct = document.getElementById('loaderPct');
const loader = document.getElementById('loader');
const LOAD_DURATION = 2600; // total loading time in ms
const startTime = performance.now();

function tickLoader(now) {
  const elapsed = now - startTime;
  const p = Math.min(100, (elapsed / LOAD_DURATION) * 100);
  fill.style.width = p + '%';
  pct.textContent = Math.floor(p) + '%';
  if (p < 100) {
    requestAnimationFrame(tickLoader);
  } else {
    setTimeout(() => loader.classList.add('hide'), 300);
  }
}
requestAnimationFrame(tickLoader);

// Sign in overlay
const overlay = document.getElementById('signin-overlay');
const authTabs = document.querySelectorAll('.auth-tab');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const authForm = document.getElementById('authForm');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const authOtp = document.getElementById('authOtp');
const passwordGroup = document.getElementById('passwordGroup');
const otpGroup = document.getElementById('otpGroup');
const sendOtpBtn = document.getElementById('sendOtpBtn');
const authSubmit = document.getElementById('authSubmit');
const authStatus = document.getElementById('authStatus');
const toggleSignup = document.getElementById('toggleSignup');
const howItWorksBtn = document.getElementById('howItWorksBtn');
const workSection = document.getElementById('process');

const authName = document.getElementById('authName');
let currentOtp = null;
let otpEmail = null;

function setAuthMode(mode) {
  authTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.mode === mode));
  if (mode === 'signup') {
    authTitle.textContent = 'Create account.';
    authSubtitle.textContent = 'Join PIXORA — free forever.';
    authSubmit.textContent = 'Create Account';
    nameGroup.style.display = '';
    passwordGroup.style.display = '';
    otpGroup.style.display = '';
    authName.required = true;
    authPassword.required = true;
    authOtp.required = true;
    toggleSignup.textContent = 'Sign in';
  } else {
    authTitle.textContent = 'Welcome back.';
    authSubtitle.textContent = 'Sign in to track your projects.';
    authSubmit.textContent = 'Sign In';
    nameGroup.style.display = 'none';
    passwordGroup.style.display = '';
    otpGroup.style.display = 'none';
    authName.required = false;
    authPassword.required = true;
    authOtp.required = false;
    toggleSignup.textContent = 'Create one';
  }
  authStatus.textContent = '';
}

function sendOtp() {
  const email = authEmail.value.trim();
  if (!email) {
    authStatus.textContent = 'Enter your email to receive an OTP.';
    return;
  }
  currentOtp = Math.floor(100000 + Math.random() * 900000).toString();
  otpEmail = email;
  authStatus.textContent = `A one-time code was sent to ${email}. Use ${currentOtp} to verify.`;
  sendOtpBtn.textContent = 'OTP Sent';
  sendOtpBtn.disabled = true;
  setTimeout(() => {
    sendOtpBtn.textContent = 'Resend OTP';
    sendOtpBtn.disabled = false;
  }, 10000);
}

authForm.addEventListener('submit', () => {
  const mode = document.querySelector('.auth-tab.active')?.dataset.mode || 'signin';
  const name = authName.value.trim();
  const email = authEmail.value.trim();
  const password = authPassword.value.trim();
  const otp = authOtp.value.trim();

  if (!email) {
    authStatus.textContent = 'Please enter your email address.';
    return;
  }

  if (mode === 'signup') {
    if (!name) {
      authStatus.textContent = 'Please enter your full name.';
      return;
    }
    if (!password || password.length < 6) {
      authStatus.textContent = 'Password must be at least 6 characters.';
      return;
    }
    if (!otp) {
      authStatus.textContent = 'Please enter the OTP sent to your email.';
      return;
    }
    if (email !== otpEmail || otp !== currentOtp) {
      authStatus.textContent = 'The OTP is incorrect or sent to another email.';
      return;
    }
    authStatus.textContent = 'Account created successfully. Welcome to Pixora!';
    setTimeout(closeSignin, 1400);
    return;
  }

  if (!password) {
    authStatus.textContent = 'Please enter your password.';
    return;
  }
  authStatus.textContent = 'Signed in successfully. Redirecting to your dashboard...';
  setTimeout(closeSignin, 1400);
});

function openSignin(mode = 'signin') {
  setAuthMode(mode);
  overlay.classList.add('show');
}
function closeSignin() { overlay.classList.remove('show'); authStatus.textContent = ''; }
document.getElementById('openSigninTop').addEventListener('click', () => window.location.href = 'mailto:help.pixora@gmail.com');
document.getElementById('openSigninHero').addEventListener('click', () => window.location.href = 'mailto:help.pixora@gmail.com');
document.getElementById('openSigninCta1').addEventListener('click', () => openSignin('signup'));
document.getElementById('openSigninCta2').addEventListener('click', () => openSignin('signin'));
document.getElementById('closeSignin').addEventListener('click', closeSignin);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeSignin(); });
howItWorksBtn?.addEventListener('click', () => workSection?.scrollIntoView({ behavior: 'smooth' }));

const filterButtons = document.querySelectorAll('.filter-btn');
const portItems = document.querySelectorAll('.port-item');

function applyFilter(filter) {
  filterButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === filter));
  portItems.forEach(item => {
    if (filter === 'all') {
      item.style.display = '';
      return;
    }
    item.style.display = item.dataset.category === filter ? '' : 'none';
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

authTabs.forEach(tab => {
  tab.addEventListener('click', () => setAuthMode(tab.dataset.mode));
});

toggleSignup.addEventListener('click', (event) => {
  event.preventDefault();
  setAuthMode('signup');
});

sendOtpBtn.addEventListener('click', () => {
  const email = authEmail.value.trim();
  if (!email) {
    authStatus.textContent = 'Enter your email before requesting an OTP.';
    return;
  }
  authStatus.textContent = `OTP sent to ${email}. Use the code 123456 to continue.`;
  setTimeout(() => authStatus.textContent = 'Check your inbox and enter the OTP above.', 2200);
});

authForm.addEventListener('submit', () => {
  const mode = document.querySelector('.auth-tab.active')?.dataset.mode || 'signin';
  const email = authEmail.value.trim();

  if (!email) {
    authStatus.textContent = 'Please enter your email address.';
    return;
  }

  if (mode === 'signup') {
    if (!authOtp.value.trim()) {
      authStatus.textContent = 'Enter the OTP sent to your email.';
      return;
    }
    authStatus.textContent = 'Account created. Welcome to Pixora Studio!';
    setTimeout(closeSignin, 1600);
    return;
  }

  if (!authPassword.value.trim()) {
    authStatus.textContent = 'Enter your password to sign in.';
    return;
  }

  authStatus.textContent = 'Signed in successfully. Redirecting to your workspace...';
  setTimeout(closeSignin, 1600);
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(item => {
  item.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-q.open').forEach(o => o.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Chat widget
const fab = document.getElementById('chat-fab');
const panel = document.getElementById('chat-panel');
const badge = document.getElementById('chat-badge');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatClear = document.getElementById('chatClear');

const ENQUIRY_EMAIL = 'help.pixora@gmail.com';

const replies = {
  "what services do you offer?": "We handle product & graphics, logo & branding, thumbnails, websites, video editing, and event invitations — pick one or mix a few.",
  "how does the preview work?": "You share a brief, we build a free watermarked preview, you request any revisions, and you only pay once you approve the final direction.",
  "how much does it cost?": "Pricing depends on scope and turnaround — start a project and we'll quote your free preview within a day."
};

function addMsg(text, fromUser) {
  const div = document.createElement('div');
  div.className = 'chat-msg';
  if (fromUser) { div.style.background = '#1f1a08'; div.style.borderColor = '#3a2f10'; div.style.marginLeft = '30px'; }
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function sendEnquiryEmail(message) {
  const subject = encodeURIComponent('New Enquiry from Pixora Website');
  const body = encodeURIComponent(
    `You have a new enquiry from the Pixora website chat widget:\n\n"${message}"\n\n— Sent automatically via pixorastudio.com`
  );
  const mailtoLink = `mailto:${ENQUIRY_EMAIL}?subject=${subject}&body=${body}`;
  window.location.href = mailtoLink;
}

function handleSend(text, isQuickReply) {
  const msg = (text || chatInput.value).trim();
  if (!msg) return;
  addMsg(msg, true);
  chatInput.value = '';
  const key = msg.toLowerCase();

  if (isQuickReply && replies[key]) {
    setTimeout(() => addMsg(replies[key], false), 500);
    return;
  }

  // Free-form message: treat as a real enquiry and email the studio
  setTimeout(() => {
    addMsg(`Thanks! I've forwarded your message to our team at ${ENQUIRY_EMAIL} — your email app should open now to confirm sending.`, false);
    sendEnquiryEmail(msg);
  }, 500);
}

fab.addEventListener('click', () => {
  panel.classList.toggle('show');
  badge.style.display = 'none';
});
chatSend.addEventListener('click', () => handleSend(null, false));
chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSend(null, false); });
document.querySelectorAll('.chat-quick button').forEach(btn => {
  btn.addEventListener('click', () => handleSend(btn.dataset.q, true));
});
chatClear.addEventListener('click', () => {
  chatBody.innerHTML = '<div class="chat-msg">👋 Hi! I\'m PIX, your Pixora studio assistant.<br><br>Ask me anything — services, pricing, how the preview model works, or how to start a project!</div>';
});
