(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q',function($http,$q){
var service={getTransactions:getTransactions,getCardSpending:getCardSpending};
return service;
function getTransactions(userId,period){
var deferred=$q.defer();
$http.get('/api/transactions?userId='+userId+'&period='+period).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
function getCardSpending(cardId){
var deferred=$q.defer();
$http.get('/api/transactions/spending?cardId='+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();