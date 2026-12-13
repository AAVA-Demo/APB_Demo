(function(){
'use strict';
angular.module('analytics.module').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('transactionCache');
var service={getTransactions:getTransactions};
return service;
function getTransactions(){
var cachedData=cache.get('transactions');
if(cachedData){
var deferred=$q.defer();
deferred.resolve(cachedData);
return deferred.promise;
}
var deferred=$q.defer();
$http.get('/api/transactions').then(function(response){
cache.put('transactions',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();