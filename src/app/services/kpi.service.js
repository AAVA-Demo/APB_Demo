(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',['$http','$q','$interval','MockDataService',function($http,$q,$interval,MockDataService){
var self=this;
var cachedKPIs=null;
var lastFetchTime=null;
var CACHE_DURATION=30000;
self.getKPIs=function(forceRefresh){
var now=new Date().getTime();
if(!forceRefresh&&cachedKPIs&&lastFetchTime&&(now-lastFetchTime)<CACHE_DURATION){
return $q.resolve(cachedKPIs);
}
var deferred=$q.defer();
setTimeout(function(){
var kpis=MockDataService.getKPIs();
cachedKPIs=kpis;
lastFetchTime=now;
deferred.resolve(kpis);
},500);
return deferred.promise;
};
self.startAutoRefresh=function(callback,interval){
return $interval(function(){
self.getKPIs(true).then(callback);
},interval||30000);
};
}]);
})();