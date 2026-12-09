var searchForm=document.getElementById('siteSearch');
var searchInput=document.getElementById('searchInput');
var searchMessage=document.getElementById('searchMessage');
var searchResults=document.getElementById('searchResults');
var popularCards=[].slice.call(document.querySelectorAll('.popular-card'));
var calculatorItems=[].slice.call(document.querySelectorAll('#allCalculators li'));
var calculatorCategories=[].slice.call(document.querySelectorAll('#allCalculators details'));

function updateCalculatorSearch(){
  var query=searchInput.value.trim().toLowerCase();
  var matches=[];
  searchResults.textContent='';
  searchResults.hidden=!query;

  popularCards.forEach(function(card){
    card.hidden=!!query&&card.textContent.toLowerCase().indexOf(query)===-1;
  });
  calculatorItems.forEach(function(item){
    var link=item.querySelector('a');
    var category=item.closest('details').querySelector('summary').textContent.replace(/\s+\d+\s*$/,'').trim();
    var title=link.textContent.trim();
    var matched=!query||(title+' '+category).toLowerCase().indexOf(query)!==-1;
    item.hidden=!matched;
    if(matched&&query)matches.push({title:title,href:link.getAttribute('href'),category:category});
  });
  calculatorCategories.forEach(function(category){
    var hasMatch=category.querySelector('li:not([hidden])')!==null;
    category.hidden=!!query&&!hasMatch;
    if(query&&hasMatch)category.open=true;
  });

  matches.forEach(function(match){
    var item=document.createElement('li');
    var link=document.createElement('a');
    var title=document.createElement('span');
    var category=document.createElement('small');
    link.href=window.location.protocol==='file:'&&match.href.charAt(0)==='/'
      ?match.href.slice(1)
      :match.href;
    title.textContent=match.title;
    category.textContent=match.category;
    link.appendChild(title);
    link.appendChild(category);
    item.appendChild(link);
    searchResults.appendChild(item);
  });

  if(!query){
    searchMessage.textContent='';
  }else if(matches.length){
    searchMessage.textContent=matches.length+' calculator'+(matches.length===1?'':'s')+' found';
  }else{
    searchMessage.textContent='No calculators matched your search. Try another term.';
  }
}

searchInput.addEventListener('input',updateCalculatorSearch);
searchForm.addEventListener('submit',function(event){
  event.preventDefault();
  updateCalculatorSearch();
});
    document.getElementById('searchFocusButton').addEventListener('click',function(){
      document.getElementById('searchInput').focus();
    });
    (function(){
      var menu=document.getElementById('navCategoryMenu');
      var toggle=document.getElementById('navCategoryToggle');
      var clickedOpen=false,pointerInside=false,focusInside=false;
      var pointerCloseTimer=null;
      function syncMenu(){
        var open=clickedOpen||pointerInside||focusInside;
        menu.classList.toggle('is-open',open);
        toggle.setAttribute('aria-expanded',String(open));
      }
      toggle.addEventListener('click',function(){
        if(clickedOpen){
          clickedOpen=false;
          focusInside=false;
        }else{
          clickedOpen=true;
        }
        syncMenu();
      });
      menu.addEventListener('pointerenter',function(event){
        if(event.pointerType==='mouse'||event.pointerType==='pen'){
          clearTimeout(pointerCloseTimer);
          pointerCloseTimer=null;
          pointerInside=true;
          syncMenu();
        }
      });
      menu.addEventListener('pointerleave',function(event){
        if(event.pointerType==='mouse'||event.pointerType==='pen'){
          clearTimeout(pointerCloseTimer);
          pointerCloseTimer=setTimeout(function(){
            pointerCloseTimer=null;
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
    })();

    (function(){
      var input=document.getElementById('calcInput');
      var message=document.getElementById('calcMessage');
      var angle='deg';
      var calculator=document.getElementById('homeCalculator');
      document.querySelectorAll('input[name="angle"]').forEach(function(radio){
        radio.addEventListener('change',function(){angle=radio.value;updatePreview()});
      });
      var justCalculated=false;
      function insert(text){
        if(input.value==='0'||input.value==='Error'||justCalculated&&!/^[+−×÷^%!]/.test(text)){
          input.value='';
        }
        input.value+=text;
        justCalculated=false;
        updatePreview();
        input.focus();
      }
      function format(value){
        if(!Number.isFinite(value))return 'Error';
        if(Object.is(value,-0)||Math.abs(value)<1e-12)value=0;
        if(Math.abs(value)>=1e12||Math.abs(value)<1e-8)return value.toExponential(8);
        return Number(value.toPrecision(12)).toString();
      }
      function evaluate(expression){
        var normalized=expression.trim().replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi');
        var tokens=[],position=0,match;
        var tokenPattern=/\s*(?:(\d+(?:\.\d*)?|\.\d+)(?:([eE][+-]?\d+))?|([A-Za-z]+)|(.))/y;
        while(position<normalized.length){
          tokenPattern.lastIndex=position;
          match=tokenPattern.exec(normalized);
          if(!match)throw new Error('Check the expression and try again.');
          position=tokenPattern.lastIndex;
          if(match[1]!==undefined){
            var numeric=Number(match[1]+(match[2]||''));
            if(!Number.isFinite(numeric))throw new Error('That number is outside the supported range.');
            tokens.push({type:'number',value:numeric});
          }else if(match[3]){
            tokens.push({type:'name',value:match[3].toLowerCase()});
          }else if('+-*/^()%!'.indexOf(match[4])!==-1){
            tokens.push({type:match[4],value:match[4]});
          }else{
            throw new Error('Check the expression and try again.');
          }
        }
        tokens.push({type:'end',value:''});
        var cursor=0;
        function peek(){return tokens[cursor]}
        function take(type){
          if(peek().type!==type)throw new Error('Check the expression and try again.');
          return tokens[cursor++];
        }
        function primary(){
          var token=peek(),value;
          if(token.type==='number'){cursor++;return token.value}
          if(token.type==='('){
            cursor++;value=additive();take(')');return value;
          }
          if(token.type==='name'){
            cursor++;
            if(token.value==='pi')return Math.PI;
            if(token.value==='e')return Math.E;
            if(!['sin','cos','tan','asin','acos','atan','sqrt','ln','log'].includes(token.value))throw new Error('Unknown function or constant.');
            take('(');value=additive();take(')');
            var radians=angle==='deg'?value*Math.PI/180:value;
            if(token.value==='sin')return Math.sin(radians);
            if(token.value==='cos')return Math.cos(radians);
            if(token.value==='tan')return Math.tan(radians);
            if(token.value==='asin')return angle==='deg'?Math.asin(value)*180/Math.PI:Math.asin(value);
            if(token.value==='acos')return angle==='deg'?Math.acos(value)*180/Math.PI:Math.acos(value);
            if(token.value==='atan')return angle==='deg'?Math.atan(value)*180/Math.PI:Math.atan(value);
            if(token.value==='sqrt')return Math.sqrt(value);
            if(token.value==='ln')return Math.log(value);
            return Math.log10(value);
          }
          throw new Error('Check the expression and try again.');
        }
        function postfix(){
          var value=primary();
          while(peek().type==='%'||peek().type==='!'){
            if(peek().type==='%'){cursor++;value/=100}
            else{
              cursor++;
              if(value<0||!Number.isInteger(value)||value>170)throw new Error('Factorial requires a whole number from 0 to 170.');
              var factorial=1;
              for(var n=2;n<=value;n++)factorial*=n;
              value=factorial;
            }
          }
          return value;
        }
        function power(){
          var value=postfix();
          if(peek().type==='^'){cursor++;value=Math.pow(value,unary())}
          return value;
        }
        function unary(){
          if(peek().type==='+'){cursor++;return unary()}
          if(peek().type==='-'){cursor++;return -unary()}
          return power();
        }
        function multiplicative(){
          var value=unary(),operator;
          while(peek().type==='*'||peek().type==='/'){
            operator=tokens[cursor++].type;
            var right=unary();
            value=operator==='*'?value*right:value/right;
          }
          return value;
        }
        function additive(){
          var value=multiplicative(),operator;
          while(peek().type==='+'||peek().type==='-'){
            operator=tokens[cursor++].type;
            var right=multiplicative();
            value=operator==='+'?value+right:value-right;
          }
          return value;
        }
        var result=additive();
        if(peek().type!=='end')throw new Error('Check the expression and try again.');
        if(!Number.isFinite(result))throw new Error('This expression does not have a finite result.');
        return result;
      }
      function updatePreview(){
        message.classList.remove('error');
        message.classList.remove('preview');
        if(!input.value.trim()){
          message.textContent='';
          return;
        }
        try{
          message.textContent='= '+format(evaluate(input.value));
          message.classList.add('preview');
        }catch(error){
          message.textContent='';
        }
      }
      calculator.querySelectorAll('.key').forEach(function(key){
        key.addEventListener('click',function(){
          var action=key.getAttribute('data-action'),value=key.getAttribute('data-value');
          if(action==='equals'){
            try{
              input.value=format(evaluate(input.value));
              message.textContent='';
              message.classList.remove('error');
              message.classList.remove('preview');
              justCalculated=true;
            }catch(error){
              message.textContent=error.message;
              message.classList.remove('preview');
              message.classList.add('error');
              justCalculated=false;
            }
            input.focus();
            return;
          }
          if(action==='clear'){
            input.value='0';message.textContent='';message.classList.remove('error');message.classList.remove('preview');justCalculated=false;input.focus();return;
          }
          if(action==='backspace'){
            if(justCalculated||input.value==='Error')input.value='0';
            else input.value=input.value.slice(0,-1)||'0';
            justCalculated=false;updatePreview();input.focus();return;
          }
          if(value!==null)insert(value);
        });
      });
      input.addEventListener('keydown',function(e){
        if(e.key==='Enter'){
          e.preventDefault();
          calculator.querySelector('[data-action="equals"]').click();
        }
        if(e.key==='Escape')calculator.querySelector('[data-action="clear"]').click();
        if(e.key==='Backspace'||e.key.length===1)justCalculated=false;
      });
      input.addEventListener('input',function(){justCalculated=false;updatePreview()});
    })();