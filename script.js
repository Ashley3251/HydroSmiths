const $=id=>document.getElementById(id);
const menu=document.querySelector('.menu'), dialog=document.querySelector('dialog');
function expand(open){
 menu.setAttribute('aria-expanded',String(open));
 $('nav').classList.toggle('open',open);
}
menu.onclick=()=>expand(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
document.querySelectorAll('[data-job]').forEach(a=>a.onclick=()=>{$('job').value=a.dataset.job});
document.querySelector('.close').onclick=()=>dialog.close();
const statusLine=dialog.querySelector('small');
$('quote').onsubmit=e=>{
 e.preventDefault();
 const val=id=>$(id).value.trim();
 if(!val('name')){$('name').value='';$('name').reportValidity();return}
 const postcode=val('postcode').toUpperCase(), service=val('job');
 const body=['Hi Ashley,','Could I get a quote for the following?',[service,postcode,val('notes')].filter(Boolean).join('\n'),['Thanks,',val('name'),val('tel')].filter(Boolean).join('\n')].join('\n\n');
 $('draft').value=body;
 $('email').href='mailto:hydrosmiths123@gmail.com?subject='+encodeURIComponent('Quote request - '+service+' - '+postcode)+'&body='+encodeURIComponent(body);
 statusLine.textContent='Use your email app to finish sending.';
 dialog.showModal()
};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('draft').value);statusLine.textContent='Copied. Paste into an email or text to Ashley.'}
 catch{$('draft').focus();$('draft').select();statusLine.textContent='Select Copy to copy the highlighted text.'}
}
