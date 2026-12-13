(function(){
'use strict';
angular.module('multiCardModule').filter('cardFilter',[function(){
return function(cards,filterText){
if(!filterText){return cards;}
var text=filterText.toLowerCase();
return cards.filter(function(card){
return(card.cardType||'').toLowerCase().indexOf(text)>-1||(card.cardNumber||'').toLowerCase().indexOf(text)>-1||(card.status||'').toLowerCase().indexOf(text)>-1;});};
}]);
})();