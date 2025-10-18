
// Simple auth stored in localStorage (username/password plain text for demo only)
const USERS_KEY = 'ly_users_v1';
const CURRENT_USER_KEY = 'ly_current_user_v1';

function readUsers(){ try{ return JSON.parse(localStorage.getItem(USERS_KEY)||'[]'); }catch(e){return [];} }
function saveUsers(u){ localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function signup(username,password){
  const users = readUsers();
  if(users.find(x=>x.username===username)){ alert('Username exists'); return false; }
  users.push({ username, password });
  saveUsers(users);
  alert('Signup successful — you are now logged in');
  localStorage.setItem(CURRENT_USER_KEY, username);
  window.location.href = 'index.html';
  return true;
}
function signin(username,password){
  const users = readUsers();
  const found = users.find(x=>x.username===username && x.password===password);
  if(!found){ alert('Invalid credentials'); return false; }
  localStorage.setItem(CURRENT_USER_KEY, username);
  alert('Signed in');
  window.location.href = 'index.html';
  return true;
}
function signout(){
  localStorage.removeItem(CURRENT_USER_KEY);
  alert('Signed out');
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', ()=>{
  const su = document.getElementById('signupForm');
  const si = document.getElementById('signinForm');
  const current = document.getElementById('currentUser');
  const logoutBtn = document.getElementById('logoutBtn');
  const cur = localStorage.getItem(CURRENT_USER_KEY);
  if(current) current.textContent = cur || '—';
  if(logoutBtn) logoutBtn.addEventListener('click', ()=>{ signout(); });

  if(su){
    su.addEventListener('submit', e=>{
      e.preventDefault();
      const u = document.getElementById('su_username').value.trim();
      const p = document.getElementById('su_password').value.trim();
      signup(u,p);
    });
  }
  if(si){
    si.addEventListener('submit', e=>{
      e.preventDefault();
      const u = document.getElementById('si_username').value.trim();
      const p = document.getElementById('si_password').value.trim();
      signin(u,p);
    });
  }
});
