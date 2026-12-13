(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['$scope','KpiAggregationService','$interval'];
function DashboardController($scope,KpiAggregationService,$interval){
var vm=this;
vm.kpiData={};
vm.loading=true;
vm.error=null;
vm.loadKPIs=loadKPIs;
vm.refreshKPIs=refreshKPIs;
activate();
function activate(){
loadKPIs();
var refreshInterval=$interval(refreshKPIs,30000);
$scope.$on('$destroy',function(){$interval.cancel(refreshInterval);});}
function loadKPIs(){
vm.loading=true;
vm.error=null;
KpiAggregationService.fetchKPIs().then(function(data){
vm.kpiData=data;
vm.loading=false;},function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;});}
function refreshKPIs(){
KpiAggregationService.fetchKPIs().then(function(data){
vm.kpiData=data;});}
}
})();