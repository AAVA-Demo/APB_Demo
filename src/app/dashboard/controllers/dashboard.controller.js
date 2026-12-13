(function(){
'use strict';
angular.module('ccDashboardModule').controller('CCDashboardController',['$scope','$interval','DashboardGatewayService',function($scope,$interval,DashboardGatewayService){
var vm=this;
vm.kpiMetrics=[];
vm.isLoading=true;
vm.errorMessage=null;
function loadKPIs(){
vm.isLoading=true;
DashboardGatewayService.fetchKPIs().then(function(data){
vm.kpiMetrics=[
{label:'Monthly Spend',value:data.monthlySpend,formattedValue:'$'+(data.monthlySpend||0).toFixed(2),iconClass:'glyphicon-credit-card',colorClass:'text-primary'},
{label:'Total Credit Limit',value:data.totalCreditLimit,formattedValue:'$'+(data.totalCreditLimit||0).toFixed(2),iconClass:'glyphicon-stats',colorClass:'text-success'},
{label:'Available Credit',value:data.availableCredit,formattedValue:'$'+(data.availableCredit||0).toFixed(2),iconClass:'glyphicon-ok-circle',colorClass:'text-info'},
{label:'Outstanding Amount',value:data.outstandingAmount,formattedValue:'$'+(data.outstandingAmount||0).toFixed(2),iconClass:'glyphicon-exclamation-sign',colorClass:'text-warning'}
];
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load dashboard data';
vm.isLoading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,60000);
$scope.$on('$destroy',function(){if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();