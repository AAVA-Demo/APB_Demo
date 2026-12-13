(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardKpiController',['$scope','$interval','DashboardService','KpiCalculationService',function($scope,$interval,DashboardService,KpiCalculationService){
var vm=this;
vm.kpiData={};
vm.loading=true;
function loadKpiData(){
DashboardService.getKpiData().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load KPI data';
});
}
loadKpiData();
var refreshInterval=$interval(loadKpiData,60000);
$scope.$on('$destroy',function(){$interval.cancel(refreshInterval);});
}]);
})();