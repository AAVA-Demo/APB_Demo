(function(){
'use strict';
angular.module('creditCardApp')
.service('TransactionDataService',['$http','$q',function($http,$q){
var self=this;
self.getTransactions=function(filters){
var params={};
if(filters){
if(filters.cardId)params.cardId=filters.cardId;
if(filters.startDate)params.startDate=filters.startDate.toISOString();
if(filters.endDate)params.endDate=filters.endDate.toISOString();
if(filters.category)params.category=filters.category;
if(filters.merchant)params.merchant=filters.merchant;
if(filters.minAmount)params.minAmount=filters.minAmount;
if(filters.maxAmount)params.maxAmount=filters.maxAmount;
if(filters.pageNumber)params.pageNumber=filters.pageNumber;
if(filters.pageSize)params.pageSize=filters.pageSize;
}
return $http.get('/api/transactions',{params:params}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
self.getTransactionById=function(transactionId){
return $http.get('/api/transactions/'+transactionId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();