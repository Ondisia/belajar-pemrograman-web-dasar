(function(){
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};

/* Penanda selesai */
var cks=$$('#steps-html input');
cks.forEach(function(c){c.addEventListener('change',function(){if(cks.every(function(x){return x.checked}))mark('html')})});

/* Lab HTML */
var P={
  dasar:'<h1>Profil Saya</h1>\n<p>Nama saya <b>Budi</b>. Saya sekolah di <i>SMK</i>.</p>\n<ul>\n  <li>Hobi: membaca</li>\n  <li>Cita-cita: web developer</li>\n</ul>\n<a href="https://example.com">Tautan contoh</a>',
  tabel:'<table border="1" cellpadding="6">\n  <tr>\n    <th>No</th>\n    <th>Nama</th>\n    <th>Jurusan</th>\n  </tr>\n  <tr>\n    <td>1</td>\n    <td>Sinta</td>\n    <td>RPL</td>\n  </tr>\n  <tr>\n    <td>2</td>\n    <td>Budi</td>\n    <td>TKJ</td>\n  </tr>\n</table>',
  form:'<form>\n  <label>Nama: <input type="text" placeholder="Tulis namamu"></label>\n  <br><br>\n  <label>Jurusan:\n    <select>\n      <option>RPL</option>\n      <option>TKJ</option>\n      <option>DKV</option>\n    </select>\n  </label>\n  <br><br>\n  <button type="submit">Kirim</button>\n</form>'
};

var hc=$('#h-code'),ho=$('#h-out'),hm=0;
if(!hc||!ho)return;

var style=document.createElement('style');
style.textContent='\
main:has(.lab #h-code){max-width:1360px}\
.lab:has(#h-code){width:min(100%,1280px);padding:clamp(16px,2.5vw,28px)}\
.lab .code-workspace{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr);gap:14px;align-items:start}\
.lab .code-pane{min-width:0}\
.lab .pane-title{display:block;margin:0 0 7px;font-size:.9rem;font-weight:700;color:var(--tx)}\
.lab .pane-hint{display:block;margin:-5px 0 8px;color:var(--mu);font-size:.78rem}\
.lab .code-editor{position:relative;min-width:0;height:360px;overflow:hidden;border:1px solid var(--bd);border-radius:10px;background:var(--cd)}\
.lab .code-highlight,.lab #h-code{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:14px;border:0;border-radius:0;font:14px/1.7 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:2;white-space:pre;overflow:auto}\
.lab .code-highlight{pointer-events:none;color:var(--cdtx)}\
.lab #h-code{resize:none;background:transparent;color:transparent;-webkit-text-fill-color:transparent;caret-color:#ffc43d;outline:none}\
.lab #h-code::selection{background:rgba(255,196,61,.32)}\
.lab .tag-open{color:#67e8f9;font-weight:700}.lab .tag-close{color:#f9a8d4;font-weight:700}\
.lab .tag-attr{color:#fde68a}.lab .tag-value{color:#86efac}.lab .tag-comment{color:#94a3b8;font-style:italic}.lab .tag-doctype{color:#c4b5fd}\
.lab .preview-frame{height:360px}\
@media(max-width:820px){.lab .code-workspace{grid-template-columns:minmax(0,1fr)}.lab .code-editor{height:320px}.lab .preview-frame{height:260px}}\
';
document.head.appendChild(style);

var split=hc.parentNode;
var workspace=document.createElement('div');
var pane=document.createElement('div');
var editor=document.createElement('div');
workspace.className='code-workspace';pane.className='code-pane';editor.className='code-editor';
var title=document.createElement('label');title.className='pane-title';title.htmlFor='h-code';title.textContent='Kode HTML';
var hint=document.createElement('span');hint.className='pane-hint';hint.textContent='Tag pembuka dan penutup dibedakan dengan warna.';
var highlight=document.createElement('pre');highlight.className='code-highlight';highlight.setAttribute('aria-hidden','true');
pane.appendChild(title);pane.appendChild(hint);pane.appendChild(editor);editor.appendChild(highlight);editor.appendChild(hc);
var preview=document.createElement('div'),previewTitle=document.createElement('span');
preview.className='code-pane';previewTitle.className='pane-title';previewTitle.textContent='Pratinjau';
ho.className+=' preview-frame';preview.appendChild(previewTitle);preview.appendChild(ho);
workspace.appendChild(pane);workspace.appendChild(preview);split.parentNode.replaceChild(workspace,split);

function escapeHtml(text){return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function highlightCode(text){
  var escaped=escapeHtml(text);
  return escaped.replace(/(&lt;!--[\s\S]*?--&gt;|&lt;!DOCTYPE\b[^&]*?&gt;|&lt;\/?[A-Za-z][\w:-]*(?:\s+[^&<>]*?)?\s*\/??&gt;)/gi,function(tag){
    if(tag.indexOf('&lt;!--')===0)return '<span class="tag-comment">'+tag+'</span>';
    if(tag.toLowerCase().indexOf('&lt;!doctype')===0)return '<span class="tag-doctype">'+tag+'</span>';
    var closing=tag.indexOf('&lt;/')===0;
    var nameMatch=tag.match(/&lt;\/??([A-Za-z][\w:-]*)/);
    if(!nameMatch)return tag;
    var prefix=closing?'&lt;/':'&lt;';
    var remainder=tag.slice(tag.indexOf(nameMatch[1])+nameMatch[1].length);
    remainder=remainder.replace(/(\s+)([\w:-]+)(\s*=\s*)(&quot;.*?&quot;|&#39;.*?&#39;)/g,'$1<span class="tag-attr">$2</span>$3<span class="tag-value">$4</span>');
    return prefix+'<span class="'+(closing?'tag-close':'tag-open')+'">'+nameMatch[1]+'</span>'+remainder;
  });
}

function runH(){
  highlight.innerHTML=highlightCode(hc.value)+'\n';
  ho.srcdoc='<body style="font-family:sans-serif;margin:12px">'+hc.value;
  if(++hm>2)mark('html');
}

hc.value=P.dasar;
hc.addEventListener('input',runH);
hc.addEventListener('scroll',function(){highlight.scrollTop=hc.scrollTop;highlight.scrollLeft=hc.scrollLeft});
hc.addEventListener('keydown',function(e){
  if(e.key==='Tab'){e.preventDefault();var start=hc.selectionStart,end=hc.selectionEnd;hc.setRangeText('  ',start,end,'end');runH();}
  if(e.key==='Enter'){
    var before=hc.value.slice(0,hc.selectionStart),line=before.slice(before.lastIndexOf('\n')+1),indent=(line.match(/^\s*/) || [''])[0];
    if(/>\s*$/.test(line)&&!/<\s*\//.test(line))indent+='  ';
    if(indent){e.preventDefault();var pos=hc.selectionStart;hc.setRangeText('\n'+indent,pos,hc.selectionEnd,'end');runH();}
  }
});
runH();hm=0;
$$('[data-pre]').forEach(function(b){b.addEventListener('click',function(){hc.value=P[b.dataset.pre];runH()})});
})();
