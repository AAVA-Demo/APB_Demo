(function(){
'use strict';
angular.module('creditCardApp').service('TransactionAPIService',['$http','$q',function($http,$q){
var baseUrl='/api/transactions';
this.getTransactions=function(params){
var deferred=$q.defer();
var config={params:params||{}};
$http.get(baseUrl,config).then(function(response){
var transactions=response.data.map(function(txn){
return{
transactionId:txn.transactionId,
cardId:txn.cardId,
amount:txn.amount,
category:txn.category,
merchant:txn.merchant,
transactionDate:new Date(txn.transactionDate),
description:txn.description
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