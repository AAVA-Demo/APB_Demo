(function(){
'use strict';
angular.module('analyticsModule').service('TransactionDataService',['$http','$q','$cacheFactory','API_CONFIG','AuthFactory',function($http,$q,$cacheFactory,API_CONFIG,AuthFactory){
const self=this;
const cache=$cacheFactory('transactionCache');
self.getTransactions=function(dateRange){
const startDate=dateRange&&dateRange.startDate?dateRange.startDate:new Date(new Date().setMonth(new Date().getMonth()-12));
const endDate=dateRange&&dateRange.endDate?dateRange.endDate:new Date();
const cacheKey='txn_'+startDate.toISOString()+'_'+endDate.toISOString();
const cachedData=cache.get(cacheKey);
if(cachedData){
const deferred=$q.defer();
deferred.resolve(cachedData);
return deferred.promise;
}
const deferred=$q.defer();
const url=API_CONFIG.baseUrl+'/transactions/categorized?startDate='+startDate.toISOString()+'&endDate='+endDate.toISOString();
$http.get(url,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.clearCache=function(){
cache.removeAll();
};
}]);
})();