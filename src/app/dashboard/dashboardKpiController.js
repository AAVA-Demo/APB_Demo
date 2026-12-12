(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardKpiController',['KpiCalculationService','CreditCardDataFactory','$scope','$interval',function(KpiCalculationService,CreditCardDataFactory,$scope,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.loadKpis=function(){
vm.loading=true;
vm.error=null;
KpiCalculationService.getKpis().then(function(kpis){
vm.kpiData=kpis;
vm.loading=false;},function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;});};
vm.refresh=function(){
CreditCardDataFactory.clearCache();
vm.loadKpis();};
vm.loadKpis();
var refreshInterval=$interval(function(){
vm.refresh();},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();