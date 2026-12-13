(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('DashboardService',DashboardService);
DashboardService.$inject=['CreditCardAPIFactory','DataAggregationService','AuthService','$q'];
function DashboardService(CreditCardAPIFactory,DataAggregationService,AuthService,$q){
var vm=this;
vm.loadDashboardData=loadDashboardData;
function loadDashboardData(){
var deferred=$q.defer();
AuthService.validateAuth().then(function(token){
return CreditCardAPIFactory.getCreditCards(token);
}).then(function(cards){
var kpiData=DataAggregationService.aggregateKPIs(cards);
deferred.resolve(kpiData);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
}
})();