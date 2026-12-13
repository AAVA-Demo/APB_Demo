(function(){
'use strict';
angular.module('financialSummaryModule').controller('FinancialSummaryController',['kpiAggregationService','authService','$scope','$interval',function(kpiAggregationService,authService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
var refreshInterval=null;
function loadKPIs(){
vm.loading=true;
authService.validateSession().then(function(token){
return kpiAggregationService.aggregateKPIs();}).then(function(kpis){
vm.kpis=kpis;
$scope.kpis=kpis;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load financial summary';
vm.loading=false;});}
loadKPIs();
refreshInterval=$interval(loadKPIs,300000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();