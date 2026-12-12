(function(){
'use strict';
angular.module('creditCardApp').filter('cardFilter',cardFilter);
function cardFilter(){
return function(cards,searchText){
if(!searchText){
return cards;
}
const lowerSearch=searchText.toLowerCase();
return cards.filter(function(card){
return card.cardType.toLowerCase().includes(lowerSearch)||card.cardNumber.includes(lowerSearch)||card.issuer.toLowerCase().includes(lowerSearch);
});
};
}
})();