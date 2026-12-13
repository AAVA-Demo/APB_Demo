(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['TransactionApiFactory','CreditCardService','$q',function(TransactionApiFactory,CreditCardService,$q){
const self=this;
self.getTransactions=function(cardId,page,size){
const deferred=$q.defer();
const params={page:page||1,size:size||20};
if(cardId)params.cardId=cardId;
TransactionApiFactory.getTransactions(params).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getTransactionById=function(transactionId){
const deferred=$q.defer();
TransactionApiFactory.getTransactionById(transactionId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.searchTransactions=function(filters,page,size){
const deferred=$q.defer();
const params={page:page||1,size:size||20};
if(filters.merchant)params.merchant=filters.merchant;
if(filters.category)params.category=filters.category;
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
if(filters.minAmount)params.minAmount=filters.minAmount;
if(filters.maxAmount)params.maxAmount=filters.maxAmount;
TransactionApiFactory.searchTransactions(params).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();