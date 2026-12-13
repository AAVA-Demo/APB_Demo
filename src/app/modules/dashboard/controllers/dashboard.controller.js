(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','KPIAggregationService',function($scope,$interval,KPIAggregationService){
var vm=this;
vm.dashboardKPIs={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
KPIAggregationService.getDashboardKPIs().then(function(kpis){
vm.dashboardKPIs=kpis;
$scope.dashboardKPIs=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard KPIs';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();