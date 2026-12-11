(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['$scope','$interval','KPIAggregationService','RefreshService'];
function DashboardController($scope,$interval,KPIAggregationService,RefreshService){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
vm.lastUpdated=null;
vm.refreshKPIs=refreshKPIs;
init();
function init(){
loadKPIs();
startAutoRefresh();
$scope.$on('$destroy',function(){
RefreshService.stopAutoRefresh();
});
}
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPIAggregationService.getKPIs().then(function(data){
vm.kpis=data;
vm.lastUpdated=new Date();
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard KPIs. Please try again.';
vm.loading=false;
});
}
function refreshKPIs(){
loadKPIs();
}
function startAutoRefresh(){
RefreshService.startAutoRefresh(60000,loadKPIs);
}
}
})();