(function(){
'use strict';
angular.module('cardManagement').filter('cardFilter',[function(){
return function(cards,searchTerm){
if(!searchTerm)return cards;
var term=searchTerm.toLowerCase();
return cards.filter(function(card){
return(card.cardType&&card.cardType.toLowerCase().indexOf(term)!==-1)||(card.maskedNumber&&card.maskedNumber.indexOf(term)!==-1);
});
};
}]);
})();