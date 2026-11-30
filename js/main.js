(function(){
var K='belajarweb-selesai';
function load(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}}
function tampil(){var d=load();Object.keys(d).forEach(function(k){var e=document.getElementById('d-'+k);if(e)e.classList.add('on')})}
window.mark=function(id){var d=load();d[id]=1;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}tampil()};
try{var s=localStorage.getItem('belajarweb-tema');if(s)document.documentElement.dataset.theme=s}catch(e){}
var t=document.getElementById('theme');
if(t)t.addEventListener('click',function(){
  var r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme=dark?'light':'dark';
  try{localStorage.setItem('belajarweb-tema',r.dataset.theme)}catch(e){}
});
tampil();
})();
