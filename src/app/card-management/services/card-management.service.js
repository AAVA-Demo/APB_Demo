(function(){
'use strict';
angular.module('creditCard.management').service('CardManagementService',['CardDataFactory','TransactionService',function(CardDataFactory,TransactionService){
var cachedCards=null;
this.getAllCards=function(){
if(cachedCards){return Promise.resolve(cachedCards);}
return CardDataFactory.query().$promise.then(function(cards){
cachedCards=cards.slice(0,10);
return cachedCards;
});
};
this.getCardById=function(cardId){
return CardDataFactory.get({cardId:cardId}).$promise;
};
this.getCardTransactions=function(cardId){
return TransactionService.getCardTransactions(cardId);
};
}]);
})();