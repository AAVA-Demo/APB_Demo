(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KpiAggregationService','$interval',function($scope,KpiAggregationService,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.loadKpiData=function(){
vm.loading=true;
KpiAggregationService.getKpiData().then(function(data){
vm.kpiData=data;
$scope.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;
});
};
vm.loadKpiData();
var refreshInterval=$interval(function(){
vm.loadKpiData();
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();