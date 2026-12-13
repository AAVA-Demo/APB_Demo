(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['KPIAggregationService','DashboardRefreshService','$scope',function(KPIAggregationService,DashboardRefreshService,$scope){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.loadKPIs=function(){
vm.loading=true;
KPIAggregationService.getKPIs().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
});
};
vm.loadKPIs();
DashboardRefreshService.scheduleRefresh(function(){
vm.loadKPIs();
},30000);
$scope.$on('$destroy',function(){
DashboardRefreshService.cancelRefresh();
});
}]);
DashboardController.$inject=['KPIAggregationService','DashboardRefreshService','$scope'];
})();