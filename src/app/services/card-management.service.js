(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CreditCardDataService','$q',function(CreditCardDataService,$q){
var cardCache=new Map();var selectedCardId=null;
this.getAllCards=function(){if(cardCache.size>0){return $q.resolve(Array.from(cardCache.values()));}
return CreditCardDataService.fetchAllCards().then(function(cards){cards.forEach(function(card){cardCache.set(card.cardId,card);});return cards;});
};
this.getCardDetails=function(cardId){if(cardCache.has(cardId)){return $q.resolve(cardCache.get(cardId));}
return CreditCardDataService.fetchCardById(cardId).then(function(card){if(card){cardCache.set(card.cardId,card);}
return card;});
};
this.switchCard=function(cardId){selectedCardId=cardId;return this.getCardDetails(cardId);};
this.getSelectedCardId=function(){return selectedCardId;};
this.getUserCards=function(userId){return CreditCardDataService.fetchUserCards(userId).then(function(cards){cards.forEach(function(card){cardCache.set(card.cardId,card);});return cards;});
};
}]);
})();