(function(){
'use strict';
angular.module('cardsModule').service('CardManagementService',['$http','$q','CardDetailFactory',function($http,$q,CardDetailFactory){
var self=this;
var cache={};
self.getAllCards=function(){
if(cache.allCards){return $q.resolve(cache.allCards);}
return $http.get('/api/cards').then(function(response){
var cards=response.data.map(function(card){
return{cardId:card.cardId,cardNumber:card.cardNumber,cardType:card.cardType,cardHolderName:card.cardHolderName,creditLimit:card.creditLimit,availableCredit:card.availableCredit,outstandingAmount:card.outstandingAmount,monthlySpend:card.monthlySpend,status:card.status,expiryDate:card.expiryDate,issuer:card.issuer};
});
cache.allCards=cards;
return cards;
},function(error){
if(cache.allCards){return cache.allCards;}
return $q.reject(error);
});
};
self.getCardDetails=function(cardId){
if(cache['card_'+cardId]){return $q.resolve(cache['card_'+cardId]);}
return CardDetailFactory.fetchCardDetail(cardId).then(function(card){
cache['card_'+cardId]=card;
return card;
});
};
}]);
})();