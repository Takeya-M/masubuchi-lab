const menu=document.querySelector('header button');
menu.hidden=false;
document.documentElement.classList.add('js');
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open));
 menu.textContent=open?'Close':'Menu';
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
