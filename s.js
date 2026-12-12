const skillCategories = [
  {emoji:"✦",label:"All skills"},{emoji:"💻",label:"Programming"},{emoji:"🎨",label:"Design"},
  {emoji:"📷",label:"Photography"},{emoji:"🎸",label:"Music"},{emoji:"🗣️",label:"Languages"},
  {emoji:"🍳",label:"Cooking"},{emoji:"🧘",label:"Fitness"},{emoji:"✍️",label:"Writing"},
  {emoji:"📊",label:"Finance"},{emoji:"🎬",label:"Video editing"},{emoji:"🤖",label:"AI & ML"}
];

let swapCards = [
  {name:"Neha R.",loc:"Delhi, India",offer:"Python basics",want:"Graphic design",desc:"I can teach Python from scratch, including simple projects and data analysis. Looking for help with Figma or Illustrator.",tags:["Online","Beginner friendly"],category:"Programming",initial:"N",tone:"lilac"},
  {name:"Liam T.",loc:"London, UK",offer:"Acoustic guitar",want:"Spanish",desc:"I have ten years of guitar experience and love teaching beginners. Hoping to practise conversational Spanish.",tags:["In-person","Intermediate"],category:"Music",initial:"L",tone:"peach"},
  {name:"Aisha K.",loc:"Lagos, Nigeria",offer:"Digital marketing",want:"Python & ML",desc:"I can share SEO, social media growth, and campaign basics. Excited to explore machine learning.",tags:["Online","Advanced"],category:"Programming",initial:"A",tone:"mint"},
  {name:"Marco B.",loc:"Rome, Italy",offer:"Italian cooking",want:"Photography",desc:"A home chef sharing authentic Italian recipes in exchange for DSLR photography tips and feedback.",tags:["In-person","Expert"],category:"Cooking",initial:"M",tone:"yellow"},
  {name:"Mei L.",loc:"Shanghai, China",offer:"Mandarin",want:"Web development",desc:"Native Mandarin speaker offering structured practice. Looking to learn HTML, CSS, and JavaScript.",tags:["Online","Beginner friendly"],category:"Languages",initial:"M",tone:"lilac"},
  {name:"Raj P.",loc:"Bengaluru, India",offer:"React.js",want:"Music production",desc:"Frontend engineer happy to explain React, TypeScript, and project structure. Curious about Ableton and FL Studio.",tags:["Online","Expert"],category:"Programming",initial:"R",tone:"peach"}
];

const $ = (id) => document.getElementById(id);
let activeCategory = "All skills";
let searchTerm = "";
let toastTimer;

function escapeHTML(value="") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function renderTags() {
  $("skillTags").innerHTML = skillCategories.map(item => `
    <button class="category-chip ${activeCategory===item.label?"active":""}" data-category="${escapeHTML(item.label)}">
      ${item.emoji} ${escapeHTML(item.label)}
    </button>`).join("");
}

function renderCards() {
  const query = searchTerm.toLowerCase().trim();
  const filtered = swapCards.filter(card => {
    const text = [card.name,card.loc,card.offer,card.want,card.desc,card.category,...card.tags].join(" ").toLowerCase();
    const categoryMatch = activeCategory==="All skills" || card.category.toLowerCase()===activeCategory.toLowerCase() || text.includes(activeCategory.toLowerCase());
    return categoryMatch && (!query || text.includes(query));
  });
  $("resultCount").textContent = `${filtered.length} ${filtered.length===1?"swap idea":"swap ideas"}`;
  $("emptyState").hidden = filtered.length>0;
  $("cardsGrid").innerHTML = filtered.map((card,index) => `
    <article class="swap-card">
      <div class="swap-top">
        <div class="swap-avatar ${card.tone}">${escapeHTML(card.initial)}</div>
        <div class="swap-person"><b>${escapeHTML(card.name)} <span class="verified">✓</span></b><small>⌖ ${escapeHTML(card.loc)}</small></div>
      </div>
      <div class="exchange-row">
        <div class="exchange-pill offer-pill"><small>✓ CAN TEACH</small><b>${escapeHTML(card.offer)}</b></div>
        <div class="exchange-arrow">⇄</div>
        <div class="exchange-pill want-pill"><small>＋ WANTS TO LEARN</small><b>${escapeHTML(card.want)}</b></div>
      </div>
      <p>${escapeHTML(card.desc)}</p>
      <div class="swap-bottom"><div class="mini-tags">${card.tags.map(tag=>`<span>${escapeHTML(tag)}</span>`).join("")}</div><button class="connect-btn" data-connect="${escapeHTML(card.name)}">Connect ↗</button></div>
    </article>`).join("");
}

function showToast(message) {
  const toast=$("toast");
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),3200);
}

$("skillTags").addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");
  if(!button)return;
  activeCategory=button.dataset.category;
  renderTags();renderCards();
});
$("cardsGrid").addEventListener("click",event=>{
  const button=event.target.closest("[data-connect]");
  if(button) showToast(`Connection request prepared for ${button.dataset.connect}. Sign in to continue.`);
});
$("searchInput").addEventListener("input",event=>{searchTerm=event.target.value;renderCards();});
$("searchButton").addEventListener("click",()=>{searchTerm=$("searchInput").value;renderCards();});
$("searchInput").addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();renderCards();}});

$("swapForm").addEventListener("submit",event=>{
  event.preventDefault();
  const name=$("f_name").value.trim(), offer=$("f_offer").value.trim(), want=$("f_want").value.trim();
  if(!name||!offer||!want){showToast("Please add your name, the skill you can teach, and the skill you want to learn.");return;}
  const tone=["lilac","peach","mint","yellow"][Math.floor(Math.random()*4)];
  swapCards.unshift({
    name,loc:$("f_location").value.trim()||"Location not added",offer,want,
    desc:$("f_desc").value.trim()||"Looking forward to finding a friendly skill-swap partner.",
    tags:[$("f_format").value||"Flexible",$("f_level").value||"All levels"],
    category:"Community",initial:name.charAt(0).toUpperCase(),tone
  });
  event.target.reset();
  activeCategory="All skills";searchTerm="";$("searchInput").value="";
  renderTags();renderCards();
  showToast("Your swap has been added to this page!");
  $("explore").scrollIntoView({behavior:"smooth"});
});

// Demo-only account modal: validates fields but does not create a real account.
let authMode="signup";
function openAuth(mode) {
  authMode=mode;
  $("authModal").classList.add("open");
  $("authModal").setAttribute("aria-hidden","false");
  $("modalTitle").textContent=mode==="signup"?"Create your account":"Welcome back";
  $("modalSubtitle").textContent=mode==="signup"?"Start sharing skills and discovering new ones.":"Log in to continue your learning journey.";
  $("authNameLabel").hidden=mode==="login";
  $("authName").required=mode==="signup";
  $("authSubmit").textContent=mode==="signup"?"Create free account →":"Log in →";
  $("switchAuth").childNodes[0].textContent=mode==="signup"?"Already have an account? ":"New to SkillSwap? ";
  $("switchAuthButton").textContent=mode==="signup"?"Log in":"Create an account";
  setTimeout(()=>$("authEmail").focus(),100);
}
function closeAuth(){$("authModal").classList.remove("open");$("authModal").setAttribute("aria-hidden","true");}
document.querySelectorAll("[data-auth]").forEach(button=>button.addEventListener("click",()=>openAuth(button.dataset.auth)));
$("closeModal").addEventListener("click",closeAuth);
$("authModal").addEventListener("click",event=>{if(event.target===$("authModal"))closeAuth();});
$("switchAuthButton").addEventListener("click",()=>openAuth(authMode==="signup"?"login":"signup"));
$("authForm").addEventListener("submit",event=>{
  event.preventDefault();
  const message=authMode==="signup"?"Demo sign-up validated! Connect a backend for real accounts.":"Demo login form validated! Connect a backend for real authentication.";
  closeAuth();event.target.reset();showToast(message);
});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeAuth();});

$("menuToggle").addEventListener("click",()=>$("navLinks").classList.toggle("open"));
$("navLinks").addEventListener("click",event=>{if(event.target.closest("a"))$("navLinks").classList.remove("open");});

// Count-up stats when the hero metrics enter the viewport.
const metricsObserver=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
    document.querySelectorAll("[data-count]").forEach(el=>{
      const target=Number(el.dataset.count);const start=performance.now();const duration=1200;
      function tick(now){const progress=Math.min((now-start)/duration,1);el.textContent=Math.floor(target*(1-Math.pow(1-progress,3))).toLocaleString()+(target>100?"+":"");if(progress<1)requestAnimationFrame(tick);}
      requestAnimationFrame(tick);
    });
    metricsObserver.disconnect();
  }
},{threshold:.35});
metricsObserver.observe(document.querySelector(".hero-metrics"));

renderTags();
renderCards();
