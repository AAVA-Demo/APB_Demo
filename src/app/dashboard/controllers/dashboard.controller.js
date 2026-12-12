(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KPIAggregationService','$interval',function($scope,KPIAggregationService,$interval){
var vm=this;
vm.kpis=null;
vm.isLoading=true;
vm.error=null;
function loadKPIs(){
vm.isLoading=true;
KPIAggregationService.getKPIs().then(function(data){
vm.kpis=data;
vm.isLoading=false;
},function(error){
vm.error='Failed to load KPI data';
vm.isLoading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
vm.refresh=function(){
loadKPIs();
};
}]);
})();