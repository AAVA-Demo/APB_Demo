(function(){
'use strict';
angular.module('creditCardApp').service('CardAggregationService',['CardIssuerFactory','$q',function(CardIssuerFactory,$q){
var self=this;
self.aggregateCardData=function(cardIds){
var promises=cardIds.map(function(cardId){
return CardIssuerFactory.getCardDetails(cardId);
});
return $q.all(promises).then(function(cards){
return cards.map(function(card){
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
cardType:card.cardType,
cardName:card.cardName,
issuerName:card.issuerName,
creditLimit:card.creditLimit,
availableCredit:card.availableCredit,
outstandingAmount:card.outstandingAmount,
expiryDate:card.expiryDate,
status:card.status
};
});
});
};
}]);
})();