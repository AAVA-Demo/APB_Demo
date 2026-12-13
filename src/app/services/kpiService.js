(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',['$http','$cacheFactory','$q',function($http,$cacheFactory,$q){
var cache=$cacheFactory('kpiCache');
this.getAggregates=function(){
var cached=cache.get('aggregates');
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
var mockData={totalCards:3,totalSpend:4500,avgSpendPerCard:1500};
cache.put('aggregates',mockData);
deferred.resolve(mockData);
return deferred.promise;
};
}]);
})();