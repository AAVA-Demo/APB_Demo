(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['CreditCardAPIService','KPIAggregatorFactory','CacheService','$q',function(CreditCardAPIService,KPIAggregatorFactory,CacheService,$q){
this.loadKPIs=function(){
var deferred=$q.defer();
var cached=CacheService.get('dashboardKPIs');
if(cached){
deferred.resolve(cached);
return deferred.promise;
}
CreditCardAPIService.getAllCards().then(function(cards){
var kpis=KPIAggregatorFactory.aggregateKPIs(cards);
CacheService.put('dashboardKPIs',kpis,300000);
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();