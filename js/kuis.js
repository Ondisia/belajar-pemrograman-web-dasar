(function(){
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var B=RAW.split('\n').map(function(l){var a=l.split('|');return{q:a[0],c:a[1],o:a.slice(1)}});
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var N=25,cur,ans,right;
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function build(){
  ans=0;right=0;$('#score').textContent='';
  cur=sh(B).slice(0,N).map(function(x){return{q:x.q,c:x.c,o:sh(x.o)}});
  var h='';
  cur.forEach(function(q,i){
    h+='<div class="q" data-i="'+i+'"><p>'+(i+1)+'. '+esc(q.q)+'</p>';
    q.o.forEach(function(o,k){h+='<button type="button" data-k="'+k+'">'+esc(o)+'</button>'});
    h+='<small></small></div>';
  });
  $('#quiz').innerHTML=h;
  window.scrollTo(0,0);
}
$('#quiz').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  var box=b.closest('.q');if(box.dataset.done)return;
  box.dataset.done=1;
  var q=cur[+box.dataset.i],k=+b.dataset.k,ci=q.o.indexOf(q.c),bs=box.querySelectorAll('button');
  bs[ci].classList.add('ok');
  if(k===ci)right++;else b.classList.add('no');
  box.querySelector('small').textContent=k===ci?'Benar.':'Kurang tepat. Jawaban yang benar: '+q.c;
  if(++ans===N){$('#score').textContent='Skor: '+right+' dari '+N+' (nilai '+Math.round(right/N*100)+')';mark('kuis')}
});
$('#qreset').addEventListener('click',build);
build();

})();
