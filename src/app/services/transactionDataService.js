(function(){
'use strict';
angular.module('creditCardApp').service('transactionDataService',['$http','$q',function($http,$q){
var service=this;
service.getTransactions=function(userId,period){
var deferred=$q.defer();
$http.get('/api/transactions',{params:{userId:userId||'user123',period:period||'12months'}})
.then(function(response){
var transactions=response.data.map(function(txn){
return new SpendingModel(txn.category,txn.amount,txn.cardId,txn.month,new Date(txn.transactionDate));
});
deferred.resolve(transactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();