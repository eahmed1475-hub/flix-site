(function(){var h=document.documentElement,s;try{s=localStorage.getItem('flixLang')}catch(e){}
var l=s||((navigator.language||'en').toLowerCase().indexOf('ar')===0?'ar':'en');
function set(x){h.setAttribute('data-lang',x);h.lang=x;h.dir=x==='ar'?'rtl':'ltr';
document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.to===x)});
try{localStorage.setItem('flixLang',x)}catch(e){}}
set(l);document.addEventListener('click',function(e){var b=e.target.closest('.lang button');if(b)set(b.dataset.to)});})();
