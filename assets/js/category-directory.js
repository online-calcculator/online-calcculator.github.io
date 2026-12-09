(function(){
  'use strict';

  var menu=document.getElementById('navCategoryMenu');
  var toggle=document.getElementById('navCategoryToggle');
  if(menu&&toggle){
    var clickedOpen=false,pointerInside=false,focusInside=false,pointerCloseTimer=null;
    function syncMenu(){
      var open=clickedOpen||pointerInside||focusInside;
      menu.classList.toggle('is-open',open);
      toggle.setAttribute('aria-expanded',String(open));
    }
    toggle.addEventListener('click',function(){
      clickedOpen=!clickedOpen;
      syncMenu();
    });
    menu.addEventListener('pointerenter',function(event){
      if(event.pointerType==='mouse'||event.pointerType==='pen'){
        clearTimeout(pointerCloseTimer);
        pointerInside=true;
        syncMenu();
      }
    });
    menu.addEventListener('pointerleave',function(event){
      if(event.pointerType==='mouse'||event.pointerType==='pen'){
        clearTimeout(pointerCloseTimer);
        pointerCloseTimer=setTimeout(function(){
          pointerInside=false;
          syncMenu();
        },1000);
      }
    });
    menu.addEventListener('focusin',function(){
      focusInside=true;
      syncMenu();
    });
    menu.addEventListener('focusout',function(event){
      if(!menu.contains(event.relatedTarget)){
        focusInside=false;
        syncMenu();
      }
    });
    document.addEventListener('click',function(event){
      if(!menu.contains(event.target)){
        clickedOpen=false;
        focusInside=false;
        syncMenu();
      }
    });
  }

  var focusButton=document.getElementById('searchFocusButton');
  if(focusButton)focusButton.addEventListener('click',function(){
    var searchInput=document.getElementById('cp-tool-search')||
      document.getElementById('mathSearch')||
      document.getElementById('directorySearch');
    if(!searchInput)return;
    searchInput.scrollIntoView({behavior:'smooth',block:'center'});
    searchInput.focus();
  });

  var input=document.getElementById('mathSearch')||document.getElementById('directorySearch');
  if(!input)return;
  var status=document.getElementById('mathSearchStatus')||document.getElementById('directorySearchStatus');
  var noResults=document.getElementById('mathNoResults')||document.getElementById('directoryNoResults');
  var cards=Array.prototype.slice.call(document.querySelectorAll('.math-card,.directory-card'));
  var groups=Array.prototype.slice.call(document.querySelectorAll('.math-group,.directory-group'));
  var total=cards.length;
  input.addEventListener('input',function(){
    var query=input.value.trim().toLowerCase();
    var visible=0;
    cards.forEach(function(card){
      var matches=card.textContent.toLowerCase().indexOf(query)!==-1;
      card.hidden=!matches;
      if(matches)visible++;
    });
    groups.forEach(function(group){
      group.hidden=group.querySelector('.math-card:not([hidden]),.directory-card:not([hidden])')===null;
    });
    if(noResults)noResults.hidden=visible!==0;
    if(status){
      status.textContent=query
        ? 'Showing '+visible+' of '+total+' calculators'
        : 'Showing all '+total+' calculators';
    }
  });
})();
