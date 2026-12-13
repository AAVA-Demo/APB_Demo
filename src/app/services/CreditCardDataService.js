(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('kpiCache');
var API_BASE='/api';
this.getKPIData=function(){
var cacheKey='kpiData';
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(API_BASE+'/dashboard/kpis').then(function(response){
cache.put(cacheKey,response.data,{maxAge:60000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
this.getCardSummaries=function(){
var cacheKey='cardSummaries';
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(API_BASE+'/cards/summary').then(function(response){
cache.put(cacheKey,response.data,{maxAge:60000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();