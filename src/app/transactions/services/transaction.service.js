(function(){
'use strict';
angular.module('transactionModule').service('TransactionService',['TransactionDataFactory','CreditCardService','$q',function(TransactionDataFactory,CreditCardService,$q){
var vm=this;
var cache={};
vm.getTransactions=function(page,filters){
var deferred=$q.defer();
var params={
userId:filters.userId||'',
page:page||1,
size:filters.pageSize||50
};
if(filters.cardId)params.cardId=filters.cardId;
if(filters.dateFrom)params.dateFrom=filters.dateFrom;
if(filters.dateTo)params.dateTo=filters.dateTo;
if(filters.minAmount)params.minAmount=filters.minAmount;
if(filters.maxAmount)params.maxAmount=filters.maxAmount;
if(filters.searchText)params.searchText=filters.searchText;
TransactionDataFactory.fetchTransactions(params).then(function(data){
var transactions=data.transactions||[];
var cardMap=CreditCardService.getCardMap();
transactions.forEach(function(txn){
if(cardMap[txn.cardId]){
txn.cardName=cardMap[txn.cardId].cardType+' '+cardMap[txn.cardId].cardNumber;
}
});
deferred.resolve({transactions:transactions,totalCount:data.totalCount||0});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getTransactionById=function(transactionId){
var deferred=$q.defer();
if(cache[transactionId]){
deferred.resolve(cache[transactionId]);
}else{
TransactionDataFactory.fetchTransactionById(transactionId).then(function(transaction){
cache[transactionId]=transaction;
deferred.resolve(transaction);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
}]);
})();