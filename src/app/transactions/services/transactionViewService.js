(function(){
'use strict';
angular.module('transactionsModule')
.service('transactionViewService',['transactionDataFactory','$q',function(transactionDataFactory,$q){
var self=this;
var cachedTransactions=null;
self.getTransactions=function(filters){
return transactionDataFactory.fetchTransactions(filters).then(function(response){
cachedTransactions=response.transactions;
return response;
});
};
self.getTransactionDetail=function(transactionId){
if(cachedTransactions){
var found=cachedTransactions.find(function(t){return t.transactionId===transactionId;});
if(found){
return $q.resolve(found);
}
}
return transactionDataFactory.fetchTransactionDetail(transactionId);
};
}]);
})();