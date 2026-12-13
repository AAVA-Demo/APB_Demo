(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const svc=this;
const cache=$cacheFactory('transactionCache');
const CACHE_DURATION=300000;
svc.getTransactions=function(dateRange){
const cacheKey='transactions_'+dateRange.from+'_'+dateRange.to;
const cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp)<CACHE_DURATION){
return $q.resolve(cached.data);
}
return $http.get('/api/transactions',{params:{from:dateRange.from,to:dateRange.to}}).then(function(response){
const transactions=response.data;
cache.put(cacheKey,{data:transactions,timestamp:Date.now()});
return transactions;
},function(err){
return $q.reject(err);
});
};
}]);
})();