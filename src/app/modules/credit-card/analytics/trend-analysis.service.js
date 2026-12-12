(function(){
'use strict';
angular.module('creditCard.analytics').service('TrendAnalysisService',['$http','$q','$cacheFactory','API_ENDPOINTS',function($http,$q,$cacheFactory,API_ENDPOINTS){
var cache=$cacheFactory('trendCache');
this.getMonthlyTrends=function(){
var cachedData=cache.get('trends');
if(cachedData){return $q.resolve(cachedData);}
return $http.get(API_ENDPOINTS.TRANSACTIONS_TRENDS).then(function(response){
var trends=response.data.trends||[];
var result=trends.map(function(trend){
return{month:trend.month,totalSpend:trend.totalSpend||0,categoryBreakdown:trend.categoryBreakdown||[]};
});
cache.put('trends',result);
return result;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();