(function(){
'use strict';
angular.module('creditCardApp').service('CardService',['CreditCardDataFactory','$q','$window',function(CreditCardDataFactory,$q,$window){
const self=this;
self.getAllCards=function(){
return CreditCardDataFactory.fetchAllCards().then(function(cards){
const activeCardId=$window.sessionStorage.getItem('activeCardId');
cards.forEach(function(card){
card.utilization=card.creditLimit>0?((card.currentBalance/card.creditLimit)*100).toFixed(2):0;
card.isActive=card.cardId===activeCardId;
});
return{cards:cards,totalCards:cards.length,activeCard:cards.find(function(c){return c.isActive;})};
}).catch(function(error){
return $q.reject(error);
});
};
self.setActiveCard=function(cardId){
$window.sessionStorage.setItem('activeCardId',cardId);
return $q.resolve(true);
};
self.getCardDetails=function(cardId){
return CreditCardDataFactory.fetchCardDetails(cardId).then(function(card){
card.utilization=card.creditLimit>0?((card.currentBalance/card.creditLimit)*100).toFixed(2):0;
return card;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();