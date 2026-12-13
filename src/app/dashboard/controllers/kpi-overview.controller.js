(function(){
'use strict';
angular.module('dashboardOverviewModule').controller('KpiOverviewController',KpiOverviewController);
KpiOverviewController.$inject=['DashboardService','$scope','$interval'];
function KpiOverviewController(DashboardService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.loadKpis=function(){
vm.loading=true;
DashboardService.getKpiAggregate().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data.';
vm.loading=false;
});
};
vm.loadKpis();
var refreshInterval=$interval(function(){
DashboardService.getKpiAggregate().then(function(data){
vm.kpis=data;
});
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}
})();