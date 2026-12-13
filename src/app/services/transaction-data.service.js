(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('transactionCache');
vm.getTransactions=function(period){
var cacheKey='transactions_'+(period||'all');
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
var params=period?{period:period}:{};
$http.get('/api/transactions',{params:params})
.then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getMonthlyTransactions=function(){
return vm.getTransactions('current-month');
};
}]);
})();