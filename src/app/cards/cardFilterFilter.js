(function(){
'use strict';
angular.module('creditCardApp').filter('cardFilter',function(){
return function(cards,criteria){
if(!criteria||Object.keys(criteria).length===0){
return cards;
}
return cards.filter(function(card){
if(criteria.status&&card.status!==criteria.status){
return false;
}
if(criteria.type&&card.cardType!==criteria.type){
return false;
}
if(criteria.search){
var search=criteria.search.toLowerCase();
return card.cardNumber.toLowerCase().includes(search)||card.cardHolderName.toLowerCase().includes(search);
}
return true;
});
};
});
})();