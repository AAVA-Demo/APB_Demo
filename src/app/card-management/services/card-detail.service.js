(function(){
'use strict';
angular.module('cardManagement').service('CardDetailService',['$q','CreditCardDataFactory','TransactionDataFactory',function($q,CreditCardDataFactory,TransactionDataFactory){
this.getAllCards=function(){
return CreditCardDataFactory.getAllCards();
};
this.getCardDetails=function(cardId){
var deferred=$q.defer();
$q.all({card:CreditCardDataFactory.fetchCardById(cardId),transactions:TransactionDataFactory.getTransactions({cardId:cardId})}).then(function(results){
var card=results.card;
var transactions=results.transactions;
var monthlySpend=0;
transactions.forEach(function(txn){
monthlySpend+=txn.amount;
});
var cardDetail={cardId:card.cardId,cardNumber:card.cardNumber,cardType:card.cardType,bankName:card.bankName,creditLimit:card.creditLimit,outstandingAmount:card.outstandingAmount,availableCredit:card.availableCredit,monthlySpend:monthlySpend,recentTransactions:transactions.slice(0,5)};
deferred.resolve(cardDetail);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();