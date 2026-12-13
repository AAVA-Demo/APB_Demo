(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('txnCache');
return{getTransactions:function(limit){
const deferred=$q.defer();
const cacheKey='txn_'+limit;
const cached=cache.get(cacheKey);
if(cached){
deferred.resolve(cached);
}else{
$http.get('/api/transactions?limit='+(limit||100000)).then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
}};
}]);
})();