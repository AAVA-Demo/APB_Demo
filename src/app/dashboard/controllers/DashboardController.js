(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','kpiAggregationService',function($scope,$interval,kpiAggregationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
vm.error=null;
kpiAggregationService.fetchKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;});}
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();},120000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();