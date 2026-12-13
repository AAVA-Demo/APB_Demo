(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['KpiAggregationService','$scope','$interval',function(KpiAggregationService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKpis(){
KpiAggregationService.getKpis().then(function(data){
vm.kpis=data;
vm.loading=false;$scope.$apply();},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;$scope.$apply();});}
loadKpis();
var refreshInterval=$interval(function(){
loadKpis();},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();