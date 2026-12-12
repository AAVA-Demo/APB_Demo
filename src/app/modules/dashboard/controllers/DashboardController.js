(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','KPICalculationService','DashboardDataService','PollingService',function($scope,$interval,KPICalculationService,DashboardDataService,PollingService){
const vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:null};
vm.isLoading=false;
vm.error=null;
vm.loadDashboardData=function(){
vm.isLoading=true;
vm.error=null;
const cardsSummaryPromise=DashboardDataService.getCardsSummary();
const transactionAggregatePromise=DashboardDataService.getTransactionAggregate();
Promise.all([cardsSummaryPromise,transactionAggregatePromise]).then(function(results){
const cardsSummary=results[0];
const transactionData=results[1];
vm.kpis=KPICalculationService.calculateKPIs(cardsSummary,transactionData);
vm.isLoading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.isLoading=false;
$scope.$apply();
});
};
vm.init=function(){
vm.loadDashboardData();
PollingService.startPolling(vm.loadDashboardData,10000);
PollingService.onDestroy($scope);
};
vm.init();
}]);
})();