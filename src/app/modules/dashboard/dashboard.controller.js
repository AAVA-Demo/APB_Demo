(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['KpiAggregationService','$scope','$interval',DashboardController]);
function DashboardController(KpiAggregationService,$scope,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.loadKpiData=function(){
vm.loading=true;
vm.error=null;
KpiAggregationService.fetchKpiData().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.loadKpiData();
var refreshInterval=KpiAggregationService.startAutoRefresh(function(data){
vm.kpiData=data;
},10000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}
})();