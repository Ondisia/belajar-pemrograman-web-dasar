(function(){
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
/* Box model */
function bm(){
  var p=$('#bm-p').value,b=$('#bm-b').value,m=$('#bm-m').value,e=$('#bm');
  e.style.padding=p+'px';e.style.borderWidth=b+'px';e.style.margin=m+'px';
  $('#bm-c').textContent='.kotak {\n  padding: '+p+'px;\n  border: '+b+'px solid;\n  margin: '+m+'px;\n}';
}
['#bm-p','#bm-b','#bm-m'].forEach(function(s){$(s).addEventListener('input',bm)});bm();

/* Flexbox */
function fx(){
  var d=$('#fx-d').value,j=$('#fx-j').value,a=$('#fx-a').value,w=$('#fx-w').value,g=$('#fx-g').value,e=$('#fx');
  e.style.flexDirection=d;e.style.justifyContent=j;e.style.alignItems=a;e.style.flexWrap=w;e.style.gap=g+'px';
  $('#fx-c').textContent='.wadah {\n  display: flex;\n  flex-direction: '+d+';\n  justify-content: '+j+';\n  align-items: '+a+';\n  flex-wrap: '+w+';\n  gap: '+g+'px;\n}';
}
['#fx-d','#fx-j','#fx-a','#fx-w','#fx-g'].forEach(function(s){$(s).addEventListener('input',fx)});fx();

/* Responsif */
var cards='';for(var i=1;i<=6;i++)cards+='<div class="c">Kartu '+i+'</div>';
$('#rw-f').srcdoc='<style>*{box-sizing:border-box}body{margin:0;padding:10px;font-family:sans-serif}.g{display:grid;gap:8px;grid-template-columns:1fr}.c{background:#c7d2fe;color:#1e1b4b;padding:16px;border-radius:8px;text-align:center}@media (min-width:500px){.g{grid-template-columns:repeat(2,1fr)}}@media (min-width:760px){.g{grid-template-columns:repeat(3,1fr)}}</style><div class="g">'+cards+'</div>';
var moved=0;
function rw(){
  var v=+$('#rw').value;
  $('#rw-v').textContent=v+' px';$('#rw-f').style.width=v+'px';
  $('#rw-s').textContent=v>=760?'Desktop: 3 kolom':v>=500?'Tablet: 2 kolom':'HP: 1 kolom';
  if(++moved>4)mark('css');
}
$('#rw').addEventListener('input',rw);moved=-1;rw();


})();
