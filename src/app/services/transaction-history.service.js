(function(){
'use strict';
angular.module('creditCardApp').service('TransactionHistoryService',['$http','$q',function($http,$q){
var baseUrl='/api/cards';
this.getCardTransactions=function(cardId){
var deferred=$q.defer();
$http.get(baseUrl+'/'+cardId+'/transactions').then(function(response){
var transactions=response.data.map(function(txn){
return{
transactionId:txn.transactionId,
cardId:txn.cardId,
amount:txn.amount,
merchant:txn.merchant,
category:txn.category,
transactionDate:new Date(txn.transactionDate),
status:txn.status
};
});
deferred.resolve(transactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();