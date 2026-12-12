(function(){
'use strict';
angular.module('creditCardApp.kpiDashboard',['ngRoute','ui.bootstrap']).controller('KpiDashboardController',['KpiAggregationService','CreditCardDataFactory','$scope','$interval',function(KpiAggregationService,CreditCardDataFactory,$scope,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.loadKpiSummary=function(){
vm.loading=true;
vm.error=null;
KpiAggregationService.getKpiSummary().then(function(summary){
vm.kpiData=summary;
vm.loading=false;},function(error){
vm.error='Failed to load KPI summary. Please try again.';
vm.loading=false;});};
vm.triggerRefresh=function(){
CreditCardDataFactory.clearCache();
vm.loadKpiSummary();};
vm.loadKpiSummary();
var autoRefresh=$interval(function(){
vm.triggerRefresh();},30000);
$scope.$on('$destroy',function(){
if(autoRefresh){$interval.cancel(autoRefresh);}});
}]);
})();