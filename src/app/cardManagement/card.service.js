(function(){
'use strict';
angular.module('cardManagementModule').service('CardService',['CardRepositoryFactory','CardTransactionFactory','$q',function(CardRepositoryFactory,CardTransactionFactory,$q){
var self=this;
self.selectedCardId=null;
self.getAllCards=function(userId){
var deferred=$q.defer();
CardRepositoryFactory.fetchCards({userId:userId}).$promise.then(function(cards){
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getCardDetails=function(cardId){
var deferred=$q.defer();
CardRepositoryFactory.getCard({cardId:cardId}).$promise.then(function(card){
deferred.resolve(card);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getCardSpending=function(cardId){
var deferred=$q.defer();
CardTransactionFactory.getCardSpending({cardId:cardId}).$promise.then(function(spending){
deferred.resolve(spending);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.setSelectedCard=function(cardId){
self.selectedCardId=cardId;
};
self.getSelectedCard=function(){
return self.selectedCardId;
};
self.compareCards=function(cards){
var comparison=cards.map(function(card){
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
utilizationRate:((card.outstandingAmount/card.creditLimit)*100).toFixed(2),
availableCredit:card.availableCredit,
outstanding:card.outstandingAmount
};
});
return comparison;
};
}]);
})();