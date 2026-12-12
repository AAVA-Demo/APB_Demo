(function(){
'use strict';
angular.module('spendingAnalytics').service('TransactionDataService',['$http','$q','$cacheFactory','API_CONFIG',function($http,$q,$cacheFactory,API_CONFIG){
const self=this;
const cache=$cacheFactory('transactionCache');
self.getTransactions=function(dateRange){
const deferred=$q.defer();
const params={start:dateRange.start.toISOString(),end:dateRange.end.toISOString()};
const cacheKey=params.start+'_'+params.end;
const cached=cache.get(cacheKey);
if(cached){
deferred.resolve(cached);
return deferred.promise;
}
$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions,{params:params}).then(function(response){
const transactions=response.data||[];
cache.put(cacheKey,transactions);
deferred.resolve(transactions);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();