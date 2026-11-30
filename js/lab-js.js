(function(){
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
/* Lab JS */
var J={
hitung:'const judul = document.getElementById("judul");\nconst tombol = document.getElementById("tombol");\nlet hitung = 0;\n\ntombol.addEventListener("click", function () {\n  hitung++;\n  judul.textContent = "Klik ke-" + hitung;\n  console.log("Tombol diklik", hitung, "kali");\n});',
sapa:'const nama = document.getElementById("nama");\nconst judul = document.getElementById("judul");\n\ndocument.getElementById("tombol").addEventListener("click", function () {\n  if (nama.value === "") {\n    judul.textContent = "Isi namamu dulu ya";\n  } else {\n    judul.textContent = "Halo, " + nama.value + "!";\n  }\n});',
fungsi:'function luasPersegi(sisi) {\n  return sisi * sisi;\n}\n\nfor (let i = 1; i <= 3; i++) {\n  console.log("Sisi " + i + " -> luas " + luasPersegi(i));\n}'};
var jc=$('#js-code'),jr=0;
jc.value=J.hitung;
function runJ(){
  var body='<body style="font-family:sans-serif;margin:12px"><h3 id="judul" style="margin:0 0 8px">Belum ada klik</h3><input id="nama" type="text" placeholder="Nama" style="padding:6px"> <button id="tombol" style="padding:6px 12px">Klik saya</button><pre id="log" style="background:#eef;padding:8px;min-height:50px;font-size:13px"></pre>';
  var sc='var __l=document.getElementById("log");console.log=function(){__l.textContent+=Array.prototype.join.call(arguments," ")+"\\n"};window.onerror=function(m){__l.textContent+="Error: "+m};';
  $('#js-out').srcdoc=body+'<script>'+sc+'<\/script><script>'+jc.value+'<\/script>';
  if(++jr>1)mark('js');
}
$('#js-run').addEventListener('click',runJ);
$$('[data-js]').forEach(function(b){b.addEventListener('click',function(){jc.value=J[b.dataset.js];runJ()})});
runJ();jr=0;


})();
