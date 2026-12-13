(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['KPIAggregationService','DashboardRefreshService','$scope',function(KPIAggregationService,DashboardRefreshService,$scope){
const vm=this;
vm.kpiData=null;
vm.loading=true;
vm.lastUpdated=null;
function loadKPIs(){
KPIAggregationService.getKPIs('user123').then(function(kpi){
vm.kpiData=kpi;
vm.lastUpdated=kpi.lastUpdated;
vm.loading=false;
$scope.$apply();
});
}
loadKPIs();
DashboardRefreshService.startRefresh(loadKPIs,30000);
$scope.$on('$destroy',function(){
DashboardRefreshService.stopRefresh();
});
}]);
angular.module('creditCard.dashboard',[]);
})();