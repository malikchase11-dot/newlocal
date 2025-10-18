
// localStorage keys
const PROFILES_KEY = 'ly_profiles_v1';
const CURRENT_USER_KEY = 'ly_current_user_v1';

// Preloaded profiles (Pedi names)
const PRELOADED = [
  {
    id: 1,
    name: 'Tumisho Machabaphala',
    role: 'Web Developer',
    contact: '0763003213',
    email: 'machabaphalangoako@gmail.com',
    bio: 'Creative front-end developer passionate about clean code and local impact.',
    image_url: 'https://images.unsplash.com/photo-1603415526960-f7e0328ec3b9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3b0c2d0b5a9f6d4ea2f0e2e9f0d1a7c4'
  },
  {
    id: 2,
    name: 'Kgothatso Mokwebo',
    role: 'Graphic Designer',
    contact: '0714421189',
    email: 'kgothatso.mokwebo@gmail.com',
    bio: 'Visual storyteller focusing on brand design and illustrative work.',
    image_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=a1b2c3d4e5f6'
  },
  {
    id: 3,
    name: 'Thabo Rangata',
    role: 'Civil Engineer',
    contact: '0832257654',
    email: 'thabo.rangata@gmail.com',
    bio: 'Engineer working on community infrastructure and sustainable projects.',
    image_url: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=b2c3d4e5f6g7'
  },
  {
    id: 4,
    name: 'Mmapula Mothapo',
    role: 'Teacher',
    contact: '0785339971',
    email: 'mmapula.mothapo@gmail.com',
    bio: 'Dedicated primary school teacher with a passion for literacy.',
    image_url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=c3d4e5f6g7h8'
  },
  {
    id: 5,
    name: 'Lerato Phasha',
    role: 'Photographer',
    contact: '0846612217',
    email: 'lerato.phasha@gmail.com',
    bio: 'Capturing everyday life with an emphasis on portraits and events.',
    image_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=d4e5f6g7h8i9'
  }
];

function readProfiles(){
  const raw = localStorage.getItem(PROFILES_KEY);
  if(!raw){
    localStorage.setItem(PROFILES_KEY, JSON.stringify(PRELOADED));
    return PRELOADED.slice();
  }
  try{ return JSON.parse(raw);}catch(e){ localStorage.setItem(PROFILES_KEY, JSON.stringify(PRELOADED)); return PRELOADED.slice(); }
}

function saveProfiles(list){
  localStorage.setItem(PROFILES_KEY, JSON.stringify(list));
}

function getNextId(list){
  return list.reduce((max,p)=>Math.max(max,p.id),0)+1;
}

function currentUser(){ return localStorage.getItem(CURRENT_USER_KEY); }
function setCurrentUser(u){ if(u) localStorage.setItem(CURRENT_USER_KEY,u); else localStorage.removeItem(CURRENT_USER_KEY); updateAuthLinks(); }

function updateAuthLinks(){
  const a=document.getElementById('authLink'); if(a){ a.textContent = currentUser()? 'Logout' : 'Login'; a.href = currentUser()? 'auth.html':'auth.html'; }
  const a2=document.getElementById('authLink2'); if(a2){ a2.textContent = currentUser()? 'Logout' : 'Login'; a2.href='auth.html'; }
  const a3=document.getElementById('authLink3'); if(a3){ a3.textContent = currentUser()? 'Logout' : 'Login'; a3.href='auth.html'; }
  const a4=document.getElementById('authLink4'); if(a4){ a4.textContent = currentUser()? 'Logout' : 'Login'; a4.href='auth.html'; }
  const a5=document.getElementById('authLink5'); if(a5){ a5.textContent = currentUser()? 'Logout' : 'Login'; a5.href='auth.html'; }
}

function renderProfilesGrid(){
  const container = document.getElementById('profilesGrid');
  if(!container) return;
  const list = readProfiles();
  container.innerHTML = list.map(p=>`
    <div class="profile-card">
      <img src="${p.image_url}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="profile-meta">${p.role || ''}</p>
      <p class="profile-meta">${p.contact || ''}</p>
      <div style="margin-top:.5rem">
        <a class="btn" href="profile_detail.html?id=${p.id}">View</a>
        <a class="btn btn-outline" href="create_edit_profile.html?id=${p.id}">Edit</a>
        <button class="btn" onclick="handleDelete(${p.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

function handleDelete(id){
  if(!confirm('Delete this profile?')) return;
  const user = currentUser();
  if(!user){ alert('Please login to delete'); return; }
  const list = readProfiles().filter(p=>p.id!==id);
  saveProfiles(list);
  renderProfilesGrid();
  alert('Profile deleted');
}

function showProfileDetail(){
  const el = document.getElementById('profileDetail');
  if(!el) return;
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const list = readProfiles();
  const p = list.find(x=>x.id===id);
  if(!p){ el.innerHTML = '<p>Profile not found.</p>'; return; }
  el.innerHTML = `
    <div class="card profile-detail">
      <img src="${p.image_url}" alt="${p.name}" style="width:140px;height:140px;border-radius:10px;display:block;margin:0 auto 1rem">
      <h2 style="text-align:center">${p.name}</h2>
      <p class="profile-meta" style="text-align:center">${p.role}</p>
      <p style="text-align:center">${p.contact} • <a href="mailto:${p.email}">${p.email}</a></p>
      <p style="margin-top:1rem">${p.bio}</p>
      <div style="margin-top:1rem;display:flex;gap:.5rem;justify-content:center">
        <a class="btn" href="create_edit_profile.html?id=${p.id}">Edit</a>
        <button class="btn btn-outline" onclick="handleDelete(${p.id})">Delete</button>
      </div>
    </div>
  `;
}

function populateFormIfEdit(){
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  if(!id) return;
  const list = readProfiles();
  const p = list.find(x=>x.id===id);
  if(!p) return;
  document.getElementById('formTitle').textContent = 'Edit Profile';
  document.getElementById('profileId').value = p.id;
  document.getElementById('name').value = p.name;
  document.getElementById('role').value = p.role || '';
  document.getElementById('contact').value = p.contact || '';
  document.getElementById('email').value = p.email || '';
  document.getElementById('image_url').value = p.image_url || '';
  document.getElementById('bio').value = p.bio || '';
}

function handleFormSubmit(){
  const form = document.getElementById('profileForm');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const id = Number(document.getElementById('profileId').value) || null;
    const name = document.getElementById('name').value.trim();
    if(!name){ alert('Name required'); return; }
    const role = document.getElementById('role').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const email = document.getElementById('email').value.trim();
    const image_url = document.getElementById('image_url').value.trim() || 'https://via.placeholder.com/300';
    const bio = document.getElementById('bio').value.trim();
    const list = readProfiles();
    if(id){
      const idx = list.findIndex(x=>x.id===id);
      if(idx>-1){ list[idx] = { ...list[idx], name, role, contact, email, image_url, bio }; }
      saveProfiles(list);
      alert('Profile updated');
    } else {
      const next = getNextId(list);
      list.unshift({ id: next, name, role, contact, email, image_url, bio });
      saveProfiles(list);
      alert('Profile created');
    }
    window.location.href = 'profile_listings.html';
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  updateAuthLinks();
  populateFormIfEdit();
  handleFormSubmit();
  renderProfilesGrid();
  showProfileDetail();
});
