(function(){
'use strict';
angular.module('creditCardApp').service('transactionProcessingService',['$http','$q',function($http,$q){
var service=this;
service.getMonthlySummary=function(userId){
var deferred=$q.defer();
$http.get('/api/transactions/summary',{params:{userId:userId||'user123'}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
service.getTransactions=function(userId,page,pageSize,searchTerm,filters){
var deferred=$q.defer();
var params={userId:userId||'user123',page:page||1,size:pageSize||20};
if(searchTerm)params.search=searchTerm;
if(filters){
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
if(filters.cardId)params.cardId=filters.cardId;
if(filters.category)params.category=filters.category;
}
$http.get('/api/transactions',{params:params})
.then(function(response){
var transactions=response.data.transactions.map(function(txn){
return new TransactionModel(txn.transactionId,txn.cardId,txn.amount,txn.merchant,txn.category,new Date(txn.transactionDate),txn.description);
});
deferred.resolve({transactions:transactions,pagination:{currentPage:response.data.currentPage,pageSize:response.data.pageSize,totalRecords:response.data.totalRecords,totalPages:response.data.totalPages}});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();