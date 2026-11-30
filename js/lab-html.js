(function(){
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
/* Penanda selesai */
var cks=$$('#steps-html input');
cks.forEach(function(c){c.addEventListener('change',function(){if(cks.every(function(x){return x.checked}))mark('html')})});

/* Lab HTML */
var P={
dasar:'<h1>Profil Saya</h1>\n<p>Nama saya <b>Budi</b>. Saya sekolah di <i>SMK</i>.</p>\n<ul>\n  <li>Hobi: membaca</li>\n  <li>Cita-cita: web developer</li>\n</ul>\n<a href="https://example.com">Tautan contoh</a>',
tabel:'<table border="1" cellpadding="6">\n  <tr><th>No</th><th>Nama</th><th>Jurusan</th></tr>\n  <tr><td>1</td><td>Sinta</td><td>RPL</td></tr>\n  <tr><td>2</td><td>Budi</td><td>TKJ</td></tr>\n</table>',
form:'<form>\n  <label>Nama: <input type="text" placeholder="Tulis namamu"></label><br><br>\n  <label>Jurusan:\n    <select><option>RPL</option><option>TKJ</option><option>DKV</option></select>\n  </label><br><br>\n  <button type="button">Kirim</button>\n</form>'};
var hc=$('#h-code'),ho=$('#h-out'),hm=0;
function runH(){ho.srcdoc='<body style="font-family:sans-serif;margin:12px">'+hc.value;if(++hm>2)mark('html')}
hc.value=P.dasar;hc.addEventListener('input',runH);runH();hm=0;
$$('[data-pre]').forEach(function(b){b.addEventListener('click',function(){hc.value=P[b.dataset.pre];runH()})});


})();
