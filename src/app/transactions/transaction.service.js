(function(){
'use strict';
angular.module('transactionModule').service('TransactionService',['TransactionDataFactory','TransactionFilterService','$q',function(TransactionDataFactory,TransactionFilterService,$q){
var vm=this;
vm.getTransactions=function(filterCriteria,page,pageSize){
var deferred=$q.defer();
var params={
page:page||1,
pageSize:pageSize||50
};
if(filterCriteria.cardId)params.cardId=filterCriteria.cardId;
if(filterCriteria.startDate)params.startDate=filterCriteria.startDate;
if(filterCriteria.endDate)params.endDate=filterCriteria.endDate;
if(filterCriteria.category)params.category=filterCriteria.category;
if(filterCriteria.searchTerm)params.searchTerm=filterCriteria.searchTerm;
TransactionDataFactory.fetchTransactions(params).then(function(data){
var result={
transactions:data.transactions||[],
metadata:{
currentPage:data.currentPage||1,
pageSize:data.pageSize||50,
totalRecords:data.totalRecords||0,
totalPages:data.totalPages||1
}
};
deferred.resolve(result);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getTransactionById=function(transactionId){
var deferred=$q.defer();
TransactionDataFactory.fetchTransactionById(transactionId).then(function(transaction){
deferred.resolve(transaction);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();