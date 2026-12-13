(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',DashboardController);
DashboardController.$inject=['DashboardService','$scope','$interval'];
function DashboardController(DashboardService,$scope,$interval){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
activate();
function activate(){
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);});}
function loadKPIs(){
vm.loading=true;
DashboardService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;});}}
})();