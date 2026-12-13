(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KpiAggregationService','DashboardDataService','$interval',function($scope,KpiAggregationService,DashboardDataService,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.formatCurrency=DashboardDataService.formatCurrency;
vm.formatDate=DashboardDataService.formatDate;
function loadKpis(){
vm.loading=true;
KpiAggregationService.getKpis().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data';
vm.loading=false;
});
}
loadKpis();
var refreshInterval=$interval(function(){
loadKpis();
},5*60*1000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();