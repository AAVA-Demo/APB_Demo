(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
var vm=this;
vm.kpis=[];
vm.isLoading=true;
vm.lastUpdated=null;
function loadKpiData(){
vm.isLoading=true;
KpiAggregationService.getKpiData().then(function(kpiData){
vm.kpis=[{label:'Monthly Spend',value:kpiData.monthlySpend,icon:'fa-credit-card',trend:'neutral',trendPercentage:0},{label:'Total Credit Limit',value:kpiData.totalCreditLimit,icon:'fa-university',trend:'neutral',trendPercentage:0},{label:'Available Credit',value:kpiData.availableCredit,icon:'fa-money',trend:'up',trendPercentage:0},{label:'Outstanding Amount',value:kpiData.outstandingAmount,icon:'fa-exclamation-circle',trend:'down',trendPercentage:0}];
vm.lastUpdated=kpiData.lastUpdated;
vm.isLoading=false;
}).catch(function(error){
console.error('Failed to load KPI data',error);
vm.isLoading=false;
});}
loadKpiData();
var refreshInterval=$interval(loadKpiData,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();