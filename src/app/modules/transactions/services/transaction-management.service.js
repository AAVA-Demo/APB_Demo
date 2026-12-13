(function(){
'use strict';
angular.module('transactionManagement').service('TransactionManagementService',['TransactionFactory','CreditCardFactory','$q','$cacheFactory',function(TransactionFactory,CreditCardFactory,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('transactionCache');
vm.getTransactions=function(pagination,filters){
var deferred=$q.defer();
var params={page:pagination.currentPage,size:pagination.pageSize,sortBy:pagination.sortBy,sortOrder:pagination.sortOrder};
if(filters.searchTerm){
params.search=filters.searchTerm;
}
if(filters.cardId){
params.cardId=filters.cardId;
}
if(filters.category){
params.category=filters.category;
}
if(filters.dateFrom){
params.dateFrom=filters.dateFrom;
}
if(filters.dateTo){
params.dateTo=filters.dateTo;
}
$q.all({transactions:TransactionFactory.fetchTransactions(params),cards:CreditCardFactory.getAllCards()}).then(function(results){
var transactions=results.transactions.transactions;
var totalCount=results.transactions.totalCount;
var cards=results.cards;
var cardMap={};
cards.forEach(function(c){
cardMap[c.cardId]=c;
});
transactions.forEach(function(t){
if(cardMap[t.cardId]){
t.cardDetails=cardMap[t.cardId];
}
});
deferred.resolve({transactions:transactions,totalCount:totalCount,cards:cards});
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
vm.getTransactionById=function(transactionId){
var cacheKey='txn_'+transactionId;
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
TransactionFactory.getTransactionById(transactionId).then(function(txn){
if(txn){
cache.put(cacheKey,txn);
deferred.resolve(txn);
}else{
deferred.reject('Transaction not found');
}
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();