(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var self=this;
self.getCardSpending=function(cardId){
var deferred=$q.defer();
var mockSpending={
cardId:cardId,
monthlySpend:[{month:'Jan',amount:8000},{month:'Feb',amount:7500},{month:'Mar',amount:9000}],
totalTransactions:45,
averageTransactionAmount:200
};
setTimeout(function(){
deferred.resolve(mockSpending);
},150);
return deferred.promise;
};
}]);
})();