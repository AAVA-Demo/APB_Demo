(function(){
'use strict';
angular.module('ccDashboardModule').service('TransactionProcessingService',['$http','$q','DataCacheFactory',function($http,$q,DataCacheFactory){
var self=this;
self.getMonthlyData=function(){
var cacheKey='monthlyTransactions';
var cached=DataCacheFactory.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get('/api/transactions/monthly').then(function(response){
var data=response.data||{};
DataCacheFactory.put(cacheKey,data,60);
return data;
},function(error){
return $q.reject(error);
});
};
}]);
})();