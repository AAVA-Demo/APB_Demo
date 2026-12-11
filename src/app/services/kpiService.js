(function(){
'use strict';
angular.module('creditCardApp').service('kpiService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('kpiCache');
var API_BASE='/api';
this.getKPISummary=function(forceRefresh){
var cacheKey='kpiSummary';
if(forceRefresh){cache.remove(cacheKey);}
var cachedData=cache.get(cacheKey);
if(cachedData){return $q.resolve(cachedData);}
return $http.get(API_BASE+'/kpi/summary').then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();