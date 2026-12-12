(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['DashboardService','$interval','$scope',function(DashboardService,$interval,$scope){
var vm=this;
vm.kpis=[];
vm.error=null;
var refreshInterval;
function loadKPIs(){
DashboardService.getKPIs().then(function(data){
vm.kpis=[
{name:'Monthly Spend',value:data.monthlySpend,icon:'glyphicon-usd'},
{name:'Total Credit Limit',value:data.totalCreditLimit,icon:'glyphicon-credit-card'},
{name:'Available Credit',value:data.availableCredit,icon:'glyphicon-ok-circle'},
{name:'Outstanding Amount',value:data.outstandingAmount,icon:'glyphicon-warning-sign'}
];
vm.error=null;
}).catch(function(err){
vm.error='Failed to load dashboard data.';
});}
loadKPIs();
refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();