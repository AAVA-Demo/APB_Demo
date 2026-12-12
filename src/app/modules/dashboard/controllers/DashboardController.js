(function(){
'use strict';
angular.module('creditCardApp')
.controller('DashboardController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KpiAggregationService.getAggregatedKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
vm.error=null;
},function(err){
vm.error='Failed to load KPI data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();
},10000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();