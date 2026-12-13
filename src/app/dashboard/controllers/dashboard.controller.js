(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','KPIService','DataRefreshService',function($scope,KPIService,DataRefreshService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.kpiMetrics=[];
function loadKPIData(){
KPIService.getKPIData().then(function(data){
vm.kpiData=data;
vm.kpiMetrics=[
{label:'Monthly Spend',value:data.monthlySpend,icon:'fa fa-shopping-cart',color:'text-primary'},
{label:'Total Credit Limit',value:data.totalCreditLimit,icon:'fa fa-credit-card',color:'text-success'},
{label:'Available Credit',value:data.availableCredit,icon:'fa fa-money',color:'text-info'},
{label:'Outstanding Amount',value:data.outstandingAmount,icon:'fa fa-exclamation-circle',color:'text-danger'}
];
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;
});
}
loadKPIData();
DataRefreshService.startPolling(function(data){
vm.kpiData=data;
vm.kpiMetrics[0].value=data.monthlySpend;
vm.kpiMetrics[1].value=data.totalCreditLimit;
vm.kpiMetrics[2].value=data.availableCredit;
vm.kpiMetrics[3].value=data.outstandingAmount;
$scope.$apply();
},30000);
$scope.$on('$destroy',function(){
DataRefreshService.stopPolling();
});
}]);
})();