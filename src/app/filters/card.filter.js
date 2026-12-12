(function(){
'use strict';
angular.module('cardManagement').filter('cardFilter',[function(){
return function(cards,searchTerm){
if(!searchTerm){
return cards;
}
var term=searchTerm.toLowerCase();
return cards.filter(function(card){
return(card.cardName && card.cardName.toLowerCase().indexOf(term)>-1)||(card.cardType && card.cardType.toLowerCase().indexOf(term)>-1);
});
};
}]);
})();