const DEF = {
  name:"Alex Morgan", role:"Full Stack Developer", tagline:"Full Stack",
  status:"Open to Opportunities",
  bio1:"I'm a full-stack developer with 3+ years of experience building web applications that are fast, accessible, and genuinely useful. I specialize in the JavaScript ecosystem — React on the frontend, Node.js on the backend.",
  bio2:"Beyond the code, I care deeply about user experience and clean architecture. I've worked with startups, agencies, and individual clients — delivering projects that range from e-commerce platforms to real-time apps.",
  email:"alex@example.com", github:"#", linkedin:"#", twitter:"#", resume_link:"#",
  s1n:"15+",s1l:"Projects",s2n:"3yr",s2l:"Experience",s3n:"8",s3l:"Clients",
  color1:"#7c3aed", color2:"#ec4899",
  avatar: null,
  tech:["React.js","Node.js","MongoDB","JavaScript","TypeScript","MySQL","Tailwind CSS","Git & GitHub"],
  skills:[
    {name:"React.js",pct:95},{name:"JavaScript / TypeScript",pct:92},
    {name:"Node.js & Express",pct:88},{name:"CSS / Tailwind",pct:93},
    {name:"MongoDB",pct:82},{name:"MySQL / PostgreSQL",pct:78},
    {name:"Git & GitHub",pct:90},{name:"Figma / UI Design",pct:75}
  ],
  projects:[
    {title:"ShopSphere — E-Commerce",desc:"Full-stack e-commerce platform with product catalog, cart, checkout, Stripe payments, and admin dashboard. 500+ daily transactions.",tags:"React,Node.js,MongoDB,Stripe",demo:"#",github:"#",emoji:"🛒",bg:"linear-gradient(135deg,#1e0742,#3b0764,#4c1d95)"},
    {title:"DataVis Dashboard",desc:"Interactive analytics dashboard with real-time charts, custom filters, multi-role access control, and CSV export.",tags:"React,D3.js,REST API",demo:"#",github:"#",emoji:"📊",bg:"linear-gradient(135deg,#1f1237,#312e81,#1e40af)"},
    {title:"ChatFlow — Real-Time App",desc:"Real-time chat with rooms, private DMs, typing indicators, online presence, emoji reactions, and media sharing.",tags:"Socket.io,Node.js,React",demo:"#",github:"#",emoji:"💬",bg:"linear-gradient(135deg,#162032,#0c4a6e,#0e7490)"},
    {title:"AI Writing Assistant",desc:"AI-powered writing tool with document history, tone selection, custom prompts, and a rich text editor with live suggestions.",tags:"Next.js,OpenAI API,PostgreSQL",demo:"#",github:"#",emoji:"🤖",bg:"linear-gradient(135deg,#2d0748,#701a75,#9d174d)"},
    {title:"EcoTrack App",desc:"Mobile-first carbon footprint tracker with visual goals, habit streaks, community challenges, and eco-tips.",tags:"React Native,Firebase,Maps API",demo:"#",github:"#",emoji:"🌱",bg:"linear-gradient(135deg,#052e16,#064e3b,#0f766e)"},
    {title:"DevBlog",desc:"Developer blog with MDX, syntax highlighting, newsletter, dark mode, and SEO. Scores 98 on Lighthouse.",tags:"Next.js,MDX,Vercel",demo:"#",github:"#",emoji:"📝",bg:"linear-gradient(135deg,#431407,#7c2d12,#92400e)"}
  ],
  experience:[
    {title:"Frontend Developer Intern",org:"TechCorp Solutions · Hyderabad",period:"Jun–Sep 2023",desc:"Built React dashboards, cut page load by 40%, shipped 3 major features."},
    {title:"Freelance Full Stack Developer",org:"Self-Employed · Remote",period:"2022–Present",desc:"Delivered 15+ web projects for startups and small businesses end-to-end."},
    {title:"Open Source Contributor",org:"GitHub · Various Projects",period:"2021–Present",desc:"Active contributor to React utilities. 200+ GitHub stars across projects."}
  ],
  education:[
    {title:"B.Tech — Computer Science",org:"State University of Technology",period:"2020–2024",desc:"CGPA 8.7/10 · Best Final Year Project Award"},
    {title:"Full Stack Web Development",org:"The Odin Project · Online",period:"2022",desc:"200+ hours covering JS, React, Node.js, databases, dev workflows."},
    {title:"AWS Cloud Practitioner",org:"Amazon Web Services",period:"2023",desc:"Certified in EC2, S3, Lambda, CloudFront and cloud architecture."}
  ]
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STATE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
let D = JSON.parse(localStorage.getItem('pf_data') || 'null') || JSON.parse(JSON.stringify(DEF));

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RENDER PORTFOLIO
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function render(){
  const first = D.name.split(' ')[0];
  const initials = D.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();

  document.getElementById('page-title').textContent = D.name + ' | Portfolio';
  document.getElementById('nav-logo').textContent = initials + '.';
  document.getElementById('h_name').textContent = first;
  document.getElementById('h_tagline').textContent = D.tagline;
  document.getElementById('h_status').textContent = D.status;
  document.getElementById('pc_name').textContent = D.name;
  document.getElementById('pc_role').textContent = D.role;
  document.getElementById('pc_status').textContent = D.status;
  document.getElementById('pc_initials').textContent = initials;
  document.getElementById('avatarInitials').textContent = initials;
  document.getElementById('bio1_out').innerHTML = D.bio1;
  document.getElementById('bio2_out').innerHTML = D.bio2;
  document.getElementById('st1n').textContent = D.s1n;
  document.getElementById('st1l').textContent = D.s1l;
  document.getElementById('st2n').textContent = D.s2n;
  document.getElementById('st2l').textContent = D.s2l;
  document.getElementById('st3n').textContent = D.s3n;
  document.getElementById('st3l').textContent = D.s3l;
  document.getElementById('foot_logo').textContent = initials + '.';
  document.getElementById('foot_copy').textContent = `© ${new Date().getFullYear()} ${D.name} · Built with passion`;
  document.getElementById('resume_dl').href = D.resume_link;

  // avatar
  const pca = document.getElementById('pc_avatar');
  const aprev = document.getElementById('avatarPreview');
  if(D.avatar){
    pca.innerHTML = `<img src="${D.avatar}" alt="avatar">`;
    aprev.innerHTML = `<img src="${D.avatar}" alt="avatar">`;
  } else {
    pca.innerHTML = `<span id="pc_initials">${initials}</span>`;
    aprev.innerHTML = `<span id="avatarInitials">${initials}</span>`;
  }

  // tech tags
  document.getElementById('pc_tech').innerHTML = D.tech.map(t=>`<span class="tech-tag">${t}</span>`).join('');

  // skills bars
  document.getElementById('skills_out').innerHTML = D.skills.map(s=>`
    <div class="sk-item">
      <div class="sk-top"><span class="sk-name">${s.name}</span><span class="sk-pct">${s.pct}%</span></div>
      <div class="sk-track"><div class="sk-fill" data-pct="${s.pct/100}"></div></div>
    </div>`).join('');

  // experience cards in about
  const icons = ['💼','🚀','🎓','⭐','🔥','💡'];
  document.getElementById('exp_cards_about').innerHTML = D.experience.map((e,i)=>`
    <div class="exp-card">
      <div class="exp-icon">${icons[i%icons.length]}</div>
      <div class="exp-info">
        <h4>${e.title}</h4>
        <div class="co">${e.org}</div>
        <p>${e.desc}</p>
        <div class="exp-year">${e.period}</div>
      </div>
    </div>`).join('');

  // projects
  const bgs = [
    "linear-gradient(135deg,#1e0742,#3b0764,#4c1d95)",
    "linear-gradient(135deg,#1f1237,#312e81,#1e40af)",
    "linear-gradient(135deg,#162032,#0c4a6e,#0e7490)",
    "linear-gradient(135deg,#2d0748,#701a75,#9d174d)",
    "linear-gradient(135deg,#052e16,#064e3b,#0f766e)",
    "linear-gradient(135deg,#431407,#7c2d12,#92400e)"
  ];
  document.getElementById('proj_grid').innerHTML = D.projects.map((p,i)=>`
    <div class="proj-card rv">
      <div class="proj-banner" style="background:${p.bg||bgs[i%bgs.length]}">
        <div class="proj-glow"></div>${p.emoji||'🚀'}
      </div>
      <div class="proj-body">
        <div class="proj-chips">${(p.tags||'').split(',').map(t=>`<span class="chip">${t.trim()}</span>`).join('')}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="proj-footer">
          <div class="proj-links">
            <a href="${p.demo||'#'}" class="plink demo" target="_blank">Live →</a>
            <a href="${p.github||'#'}" class="plink gh" target="_blank">GitHub ↗</a>
          </div>
        </div>
      </div>
    </div>`).join('');

  // resume experience
  document.getElementById('exp_out').innerHTML = D.experience.map(e=>`
    <div class="ritem">
      <div class="ritem-top"><h4>${e.title}</h4><span class="rdate">${e.period}</span></div>
      <div class="rorg">${e.org}</div>
      <p>${e.desc}</p>
    </div>`).join('');

  document.getElementById('edu_out').innerHTML = D.education.map(e=>`
    <div class="ritem">
      <div class="ritem-top"><h4>${e.title}</h4><span class="rdate">${e.period}</span></div>
      <div class="rorg">${e.org}</div>
      <p>${e.desc}</p>
    </div>`).join('');

  // socials
  document.getElementById('socials_out').innerHTML = `
    <a href="mailto:${D.email}" class="soc" title="Email">✉</a>
    <a href="${D.github}" class="soc" title="GitHub" target="_blank">⬡</a>
    <a href="${D.linkedin}" class="soc" title="LinkedIn" target="_blank"><b>in</b></a>
    <a href="${D.twitter}" class="soc" title="Twitter" target="_blank">𝕏</a>
    <a href="${D.resume_link}" class="soc" title="Resume" target="_blank">📄</a>`;

  updateColors();
  initReveal();
  animateSkillBars();
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PANEL HELPERS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderPanelSkills(){
  document.getElementById('skillsEp').innerHTML = D.skills.map((s,i)=>`
    <div class="skill-ep-row">
      <input type="text" value="${s.name}" oninput="D.skills[${i}].name=this.value;render()" placeholder="Skill name">
      <input type="number" min="0" max="100" value="${s.pct}" oninput="D.skills[${i}].pct=+this.value;render()" placeholder="%">
      <button class="rm-btn" onclick="D.skills.splice(${i},1);renderPanelSkills();render()">✕</button>
    </div>`).join('');
}

function renderPanelTech(){
  document.getElementById('techTagsEp').innerHTML = D.tech.map((t,i)=>`
    <div class="skill-ep-row">
      <input type="text" value="${t}" oninput="D.tech[${i}]=this.value;render()" placeholder="Tag name">
      <button class="rm-btn" onclick="D.tech.splice(${i},1);renderPanelTech();render()">✕</button>
    </div>`).join('');
}

const emojis = ['🛒','📊','💬','🤖','🌱','📝','🚀','🎮','🏥','📱','🔐','⚡'];
let emojiIdx=0;
function renderPanelProjects(){
  document.getElementById('projsEp').innerHTML = D.projects.map((p,i)=>`
    <div class="proj-ep-card">
      <div class="proj-ep-top"><span>Project ${i+1}</span><button class="rm-btn" onclick="D.projects.splice(${i},1);renderPanelProjects();render()">✕</button></div>
      <div class="fg"><label>Emoji Icon</label><input type="text" value="${p.emoji||'🚀'}" maxlength="2" oninput="D.projects[${i}].emoji=this.value;render()"></div>
      <div class="fg"><label>Title</label><input type="text" value="${p.title}" oninput="D.projects[${i}].title=this.value;render()"></div>
      <div class="fg"><label>Description</label><textarea oninput="D.projects[${i}].desc=this.value;render()">${p.desc}</textarea></div>
      <div class="fg"><label>Tags (comma separated)</label><input type="text" value="${p.tags}" oninput="D.projects[${i}].tags=this.value;render()"></div>
      <div class="fg"><label>Live Demo URL</label><input type="text" value="${p.demo||'#'}" oninput="D.projects[${i}].demo=this.value;render()"></div>
      <div class="fg"><label>GitHub URL</label><input type="text" value="${p.github||'#'}" oninput="D.projects[${i}].github=this.value;render()"></div>
    </div>`).join('');
}

function renderPanelResume(){
  document.getElementById('expEp').innerHTML = D.experience.map((e,i)=>`
    <div class="proj-ep-card">
      <div class="proj-ep-top"><span>Experience ${i+1}</span><button class="rm-btn" onclick="D.experience.splice(${i},1);renderPanelResume();render()">✕</button></div>
      <div class="fg"><label>Job Title</label><input type="text" value="${e.title}" oninput="D.experience[${i}].title=this.value;render()"></div>
      <div class="fg"><label>Company / Org</label><input type="text" value="${e.org}" oninput="D.experience[${i}].org=this.value;render()"></div>
      <div class="fg"><label>Period</label><input type="text" value="${e.period}" oninput="D.experience[${i}].period=this.value;render()"></div>
      <div class="fg"><label>Description</label><textarea oninput="D.experience[${i}].desc=this.value;render()">${e.desc}</textarea></div>
    </div>`).join('');
  document.getElementById('eduEp').innerHTML = D.education.map((e,i)=>`
    <div class="proj-ep-card">
      <div class="proj-ep-top"><span>Education ${i+1}</span><button class="rm-btn" onclick="D.education.splice(${i},1);renderPanelResume();render()">✕</button></div>
      <div class="fg"><label>Title / Degree</label><input type="text" value="${e.title}" oninput="D.education[${i}].title=this.value;render()"></div>
      <div class="fg"><label>Institution</label><input type="text" value="${e.org}" oninput="D.education[${i}].org=this.value;render()"></div>
      <div class="fg"><label>Period</label><input type="text" value="${e.period}" oninput="D.education[${i}].period=this.value;render()"></div>
      <div class="fg"><label>Description</label><textarea oninput="D.education[${i}].desc=this.value;render()">${e.desc}</textarea></div>
    </div>`).join('');
}

function addSkill(){ D.skills.push({name:"New Skill",pct:80}); renderPanelSkills(); render(); }
function addTechTag(){ D.tech.push("New Tag"); renderPanelTech(); render(); }
function addProject(){
  D.projects.push({title:"New Project",desc:"Project description.",tags:"React,Node.js",demo:"#",github:"#",emoji:emojis[emojiIdx++%emojis.length],bg:""});
  renderPanelProjects(); render();
}
function addExp(){ D.experience.push({title:"Job Title",org:"Company",period:"2024",desc:"What you did here."}); renderPanelResume(); render(); }
function addEdu(){ D.education.push({title:"Degree",org:"University",period:"2024",desc:"Relevant details."}); renderPanelResume(); render(); }

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LIVE UPDATE FROM INPUTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function update(){
  D.name       = document.getElementById('e_name').value;
  D.role       = document.getElementById('e_role').value;
  D.tagline    = document.getElementById('e_tagline').value;
  D.status     = document.getElementById('e_status').value;
  D.bio1       = document.getElementById('e_bio1').value;
  D.bio2       = document.getElementById('e_bio2').value;
  D.email      = document.getElementById('e_email').value;
  D.github     = document.getElementById('e_github').value;
  D.linkedin   = document.getElementById('e_linkedin').value;
  D.twitter    = document.getElementById('e_twitter').value;
  D.resume_link= document.getElementById('e_resume_link').value;
  D.s1n=document.getElementById('e_s1n').value; D.s1l=document.getElementById('e_s1l').value;
  D.s2n=document.getElementById('e_s2n').value; D.s2l=document.getElementById('e_s2l').value;
  D.s3n=document.getElementById('e_s3n').value; D.s3l=document.getElementById('e_s3l').value;
  render();
}

function updateColors(){
  const c1 = document.getElementById('e_color1').value;
  const c2 = document.getElementById('e_color2').value;
  D.color1=c1; D.color2=c2;
  document.documentElement.style.setProperty('--v', c1);
  document.documentElement.style.setProperty('--p', c1+'cc');
  document.documentElement.style.setProperty('--pk', c2);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// AVATAR UPLOAD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function uploadAvatar(e){
  const file = e.target.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = ev => { D.avatar = ev.target.result; render(); showToast('Avatar updated!'); };
  reader.readAsDataURL(file);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PERSIST
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function saveToLocal(){
  localStorage.setItem('pf_data', JSON.stringify(D));
  showToast('✅ Profile saved! Changes persist across sessions.');
}

function showToast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3000);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PANEL TOGGLE & TABS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function togglePanel(){
  const p=document.getElementById('editPanel');
  p.classList.toggle('open');
  if(p.classList.contains('open')){
    renderPanelSkills(); renderPanelTech();
    renderPanelProjects(); renderPanelResume();
  }
}

function switchTab(name){
  document.querySelectorAll('.ep-tab').forEach((t,i)=>{
    const tabs=['profile','skills','projects','resume'];
    t.classList.toggle('active', tabs[i]===name);
  });
  document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));
  document.getElementById('tab-'+name).classList.add('active');
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SKILL BARS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function animateSkillBars(){
  document.querySelectorAll('.sk-fill').forEach(f=>{
    const pct = f.dataset.pct || 0;
    const io = new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){ f.style.transform=`scaleX(${pct})`; io.disconnect(); }
    },{threshold:.3});
    io.observe(f.closest('.sk-item')||f);
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// REVEAL ON SCROLL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initReveal(){
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('on'); });
  },{threshold:.12});
  document.querySelectorAll('.rv').forEach(el=>{ el.classList.remove('on'); io.observe(el); });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CANVAS STARS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const canvas=document.getElementById('bgc'), ctx=canvas.getContext('2d');
let W,H,stars=[];
function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
resize(); window.addEventListener('resize',resize);
for(let i=0;i<200;i++) stars.push({x:Math.random()*3000,y:Math.random()*3000,r:Math.random()*1.4+.2,o:Math.random()*.7+.1,s:Math.random()*.3+.1,t:Math.random()*Math.PI*2});
(function loop(){
  ctx.clearRect(0,0,W,H);
  stars.forEach(s=>{
    s.t+=.007; const op=s.o*(0.5+0.5*Math.sin(s.t));
    ctx.beginPath(); ctx.arc(s.x%W,s.y%H,s.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(255,255,255,${op})`; ctx.fill();
    s.y-=s.s*.12; if(s.y<0) s.y=H;
  });
  requestAnimationFrame(loop);
})();

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CURSOR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const cd=document.getElementById('cd'),cr=document.getElementById('cr');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cd.style.left=mx+'px';cd.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.13;ry+=(my-ry)*.13;cr.style.left=rx+'px';cr.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,input,textarea,.proj-card,.exp-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>cr.classList.add('big'));
  el.addEventListener('mouseleave',()=>cr.classList.remove('big'));
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCROLL TOP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
window.addEventListener('scroll',()=>{
  document.getElementById('stb').classList.toggle('show',window.scrollY>400);
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONTACT FORM
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function submitForm(){
  const n=document.getElementById('fn').value.trim();
  const e=document.getElementById('fe').value.trim();
  const m=document.getElementById('fm').value.trim();
  if(!n||!e||!m){showToast('⚠️ Please fill Name, Email & Message.');return;}
  const btn=document.querySelector('.submit-btn');
  btn.textContent='Sending...';btn.disabled=true;
  setTimeout(()=>{
    btn.textContent='Sent! ✓';btn.style.background='linear-gradient(135deg,#16a34a,#22c55e)';
    document.getElementById('sb').style.display='flex';
    ['fn','fe','fs','fb','fm'].forEach(id=>document.getElementById(id).value='');
    showToast('✅ Message sent successfully!');
  },1400);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// INIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
render();
// sync color pickers
document.getElementById('e_color1').value = D.color1||'#7c3aed';
document.getElementById('e_color2').value = D.color2||'#ec4899';
updateColors();
showToast('✏️ Click the pencil button to edit your profile!');