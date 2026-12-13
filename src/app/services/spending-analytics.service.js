(function(){
'use strict';
angular.module('creditCardApp').service('SpendingAnalyticsService',['$http','$q','MockDataService',function($http,$q,MockDataService){
var self=this;
var cachedInsights=null;
var CACHE_TTL=300000;
var lastFetchTime=null;
self.getSpendingInsights=function(){
var now=new Date().getTime();
if(cachedInsights&&lastFetchTime&&(now-lastFetchTime)<CACHE_TTL){
return $q.resolve(cachedInsights);
}
var deferred=$q.defer();
setTimeout(function(){
var insights=MockDataService.getSpendingInsights();
cachedInsights=insights;
lastFetchTime=now;
deferred.resolve(insights);
},500);
return deferred.promise;
};
}]);
})();