(function(){
'use strict';
angular.module('creditCardApp').service('SearchFilterService',['$http','$q','TransactionDataService',function($http,$q,TransactionDataService){
var self=this;
self.executeSearch=function(filters){
var params={};
if(filters.cardId){params.cardId=filters.cardId;}
if(filters.startDate){params.startDate=filters.startDate;}
if(filters.endDate){params.endDate=filters.endDate;}
if(filters.merchantName){params.merchantName=filters.merchantName;}
if(filters.category){params.category=filters.category;}
if(filters.minAmount){params.minAmount=filters.minAmount;}
if(filters.maxAmount){params.maxAmount=filters.maxAmount;}
return $http.get('/api/transactions/search',{params:params}).then(function(response){
return response.data||[];
},function(error){
return TransactionDataService.fetchTransactions().then(function(transactions){
return self.filterLocally(transactions,filters);
});
});
};
self.filterLocally=function(transactions,filters){
return transactions.filter(function(txn){
if(filters.cardId&&txn.cardId!==filters.cardId){return false;}
if(filters.merchantName&&txn.merchantName.toLowerCase().indexOf(filters.merchantName.toLowerCase())===-1){return false;}
if(filters.category&&txn.category!==filters.category){return false;}
if(filters.minAmount&&txn.amount<filters.minAmount){return false;}
if(filters.maxAmount&&txn.amount>filters.maxAmount){return false;}
if(filters.startDate&&new Date(txn.transactionDate)<new Date(filters.startDate)){return false;}
if(filters.endDate&&new Date(txn.transactionDate)>new Date(filters.endDate)){return false;}
return true;
});
};
}]);
})();