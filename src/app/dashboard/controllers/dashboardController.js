(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('dashboardController',['$scope','kpiAggregationService','refreshService',function($scope,kpiAggregationService,refreshService){
var vm=this;vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:null};vm.loading=true;vm.error=null;function loadKPIs(){
vm.loading=true;vm.error=null;kpiAggregationService.getKPIs().then(function(data){
vm.kpis=data;vm.loading=false;},function(error){
vm.error='Failed to load dashboard data. Please try again.';vm.loading=false;});}
loadKPIs();refreshService.startRefresh(function(){
kpiAggregationService.getKPIs().then(function(data){
vm.kpis=data;});},30000);$scope.$on('$destroy',function(){
refreshService.stopRefresh();});}]);
})();