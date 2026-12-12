(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','$cacheFactory',TransactionDataFactory]);
function TransactionDataFactory($http,$q,$cacheFactory){
var API_ENDPOINT='/api/transactions/categorized';
var cache=$cacheFactory('transactionCache');
return{
fetchCategorizedTransactions:function(){
var deferred=$q.defer();
var cachedData=cache.get('transactions');
if(cachedData){
deferred.resolve(cachedData);
return deferred.promise;
}
$http.get(API_ENDPOINT).then(function(response){
var transactions=response.data||[];
cache.put('transactions',transactions);
deferred.resolve(transactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
clearCache:function(){
cache.removeAll();
}
};
}
})();