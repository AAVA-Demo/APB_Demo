(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['$scope','$interval','KpiAggregationService'];
function DashboardController($scope,$interval,KpiAggregationService){
var vm=this;
vm.kpiData={};
vm.loading=true;
vm.error=null;
vm.refreshKpis=refreshKpis;
activate();
function activate(){
refreshKpis();
var refreshInterval=$interval(refreshKpis,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}
function refreshKpis(){
vm.loading=true;
vm.error=null;
KpiAggregationService.getKpiData().then(function(data){
vm.kpiData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
}
})();