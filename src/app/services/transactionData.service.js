(function(){
'use strict';
angular.module('spendingAnalytics').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var service=this;
var apiEndpoint='/api/transactions/categorized';
var cache=$cacheFactory('transactionCache');
var cacheTTL=300000;
service.getCategorizedTransactions=function(months){
var cacheKey='transactions_'+months;
var cachedData=cache.get(cacheKey);
var cacheTime=cache.get(cacheKey+'_time');
if(cachedData && cacheTime && (Date.now()-cacheTime<cacheTTL)){
return $q.resolve(cachedData);
}
return $http.get(apiEndpoint,{params:{months:months}}).then(function(response){
cache.put(cacheKey,response.data);
cache.put(cacheKey+'_time',Date.now());
return response.data;
}).catch(function(err){
return $q.reject(err);
});
};
}]);
})();