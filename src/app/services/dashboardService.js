(function(){
'use strict';
angular.module('creditCardApp')
.service('DashboardService',['KPIAggregationService','CardDataFactory','$q',function(KPIAggregationService,CardDataFactory,$q){
var self=this;
self.loadKPIs=function(){
var deferred=$q.defer();
CardDataFactory.fetchAllCardsData().then(function(cards){
var kpis=KPIAggregationService.computeKPIs(cards);
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();