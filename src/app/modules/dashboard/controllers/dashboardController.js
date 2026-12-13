(function(){
'use strict';
angular.module('ccDashboardModule').controller('DashboardController',['kpiCalculatorService','dataRefreshService','$scope',function(kpiCalculatorService,dataRefreshService,$scope){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
kpiCalculatorService.calculateKPIs().then(function(kpis){
vm.kpis=kpis;
$scope.kpis=kpis;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load KPIs';
vm.loading=false;});}
loadKPIs();
dataRefreshService.startAutoRefresh(loadKPIs);
$scope.$on('$destroy',function(){
dataRefreshService.stopAutoRefresh();});
}]);
})();