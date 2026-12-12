(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','CreditCardDataService',function($http,$q,CreditCardDataService){
var self=this;
self.getTransactions=function(page,pageSize,sortBy,order){
var params={page:page||1,size:pageSize||25,sort:sortBy||'date',order:order||'desc'};
return $http.get('/api/transactions',{params:params}).then(function(response){
var transactions=response.data.transactions||[];
var metadata=response.data.metadata||{currentPage:1,pageSize:25,totalRecords:0,totalPages:0};
var enrichPromises=transactions.map(function(txn){
return CreditCardDataService.getCardDetails(txn.cardId).then(function(card){
txn.cardName=card.cardNumber||'Unknown';
return txn;
},function(){
txn.cardName='Unknown';
return txn;
});
});
return $q.all(enrichPromises).then(function(enrichedTxns){
return{transactions:enrichedTxns,metadata:metadata};
});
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