(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const API_BASE='/api/analytics';
const cache=$cacheFactory('analyticsCache');
const CACHE_TTL=300000;
return{
getSpendingAnalytics:function(userId,dateRange){
const cacheKey='analytics_'+userId+'_'+JSON.stringify(dateRange);
const cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
const deferred=$q.defer();
$http.get(API_BASE+'/spending',{params:{userId:userId,start:dateRange.start,end:dateRange.end}})
.then(function(response){
cache.put(cacheKey,{data:response.data,timestamp:Date.now()});
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();