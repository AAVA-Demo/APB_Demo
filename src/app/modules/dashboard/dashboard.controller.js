(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','CreditCardDataService','KPIAggregationService',function($scope,$interval,CreditCardDataService,KPIAggregationService){
var vm=this;
vm.kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};
vm.loading=true;
vm.error=null;
init();
function init(){
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}
function loadKPIs(){
vm.loading=true;
vm.error=null;
CreditCardDataService.getAllCards().then(function(cards){
vm.kpis=KPIAggregationService.computeKPIs(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
}]);
})();