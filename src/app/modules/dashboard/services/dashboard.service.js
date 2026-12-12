(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',DashboardService);
DashboardService.$inject=['CreditCardDataFactory','AggregationService','AuthService','$q'];
function DashboardService(CreditCardDataFactory,AggregationService,AuthService,$q){
this.loadDashboardKPIs=function(){
if(!AuthService.isAuthenticated()){
return $q.reject('Not authenticated');
}
const userId=AuthService.getUserId();
const deferred=$q.defer();
$q.all({cards:CreditCardDataFactory.getAllCards(userId),monthlySpend:CreditCardDataFactory.getMonthlySpend(userId)}).then(function(results){
const kpis=AggregationService.calculateKPIs(results.cards);
kpis.monthlySpend=results.monthlySpend;
kpis.lastRefreshed=new Date();
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}
})();