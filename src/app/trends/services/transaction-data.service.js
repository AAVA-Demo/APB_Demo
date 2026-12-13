(function(){
'use strict';
angular.module('trendsModule').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('transactionCache');
self.getHistoricalTransactions=function(dateRange){
var cacheKey='hist_'+dateRange.startDate+'_'+dateRange.endDate;
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var params={start:dateRange.startDate,end:dateRange.endDate};
return $http.get('/api/transactions/history',{params:params}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();