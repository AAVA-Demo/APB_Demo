(function(){
'use strict';
angular.module('creditCardDashboard').service('DashboardService',['CreditCardFactory','$q','AggregationService','$cacheFactory',function(CreditCardFactory,$q,AggregationService,$cacheFactory){
var vm=this;
var cache=$cacheFactory('dashboardCache');
vm.getKPIs=function(){
var cacheKey='dashboard_kpis';
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
$q.all({cards:CreditCardFactory.getAllCards()}).then(function(results){
var cards=results.cards;
var kpis=AggregationService.aggregateKPIs(cards);
var data={kpis:kpis,cards:cards};
cache.put(cacheKey,data);
deferred.resolve(data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();