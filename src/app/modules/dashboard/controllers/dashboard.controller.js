(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KPIAggregationService','$interval',function($scope,KPIAggregationService,$interval){
var vm=this;
vm.kpi={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KPIAggregationService.getKPIs().then(function(kpi){
vm.kpi=kpi;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
KPIAggregationService.getKPIs().then(function(kpi){
vm.kpi=kpi;
});
},900000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();