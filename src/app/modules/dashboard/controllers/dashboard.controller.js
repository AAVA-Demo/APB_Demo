(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',DashboardController);
DashboardController.$inject=['$scope','$interval','DashboardService'];
function DashboardController($scope,$interval,DashboardService){
const vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
vm.refreshInterval=null;
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
DashboardService.loadDashboardKPIs().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.startAutoRefresh=function(){
vm.refreshInterval=$interval(function(){
vm.loadKPIs();
},60000);
};
vm.stopAutoRefresh=function(){
if(vm.refreshInterval){
$interval.cancel(vm.refreshInterval);
}
};
vm.loadKPIs();
vm.startAutoRefresh();
$scope.$on('$destroy',function(){
vm.stopAutoRefresh();
});
}
})();