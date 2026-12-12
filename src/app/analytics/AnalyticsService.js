(function(){
'use strict';
angular.module('analyticsModule',['ngResource']).factory('AnalyticsService',['$http','AuthService','$cacheFactory',function($http,AuthService,$cacheFactory){
var apiBase='https://api.example.com';
var cache=$cacheFactory('analyticsCache');
function getSpendingAnalytics(){
var cacheKey='analytics_12months';
var cached=cache.get(cacheKey);
if(cached){return Promise.resolve(cached);}
return $http.get(apiBase+'/api/users/me/analytics/spending?period=12months',{headers:{'Authorization':'Bearer '+AuthService.getToken()}}).then(function(response){
cache.put(cacheKey,response.data,{maxAge:300000});
return response.data;
});}
return{getSpendingAnalytics:getSpendingAnalytics};
}]);
})();