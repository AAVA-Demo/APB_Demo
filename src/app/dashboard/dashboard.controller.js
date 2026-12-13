(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['$scope','$q','$interval','CreditCardService','TransactionService','KPIService'];
function DashboardController($scope,$q,$interval,CreditCardService,TransactionService,KPIService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
$q.all({
cards:CreditCardService.getAllCards(),
monthlySpend:TransactionService.getMonthlySpend()
}).then(function(results){
vm.kpis=KPIService.aggregateKPIs(results.cards,results.monthlySpend);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboardData();
var refreshInterval=$interval(function(){
loadDashboardData();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}
})();