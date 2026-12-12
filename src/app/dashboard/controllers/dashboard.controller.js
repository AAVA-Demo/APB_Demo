(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','KPIAggregationService','DashboardRefreshService',function($scope,KPIAggregationService,DashboardRefreshService){
const vm=this;
vm.kpiData={};
vm.loading=true;
vm.error=null;
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
KPIAggregationService.getKPIs().then(function(data){
vm.kpiData=data;
$scope.kpiData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.loadKPIs();
DashboardRefreshService.startAutoRefresh(function(){
vm.loadKPIs();
});
$scope.$on('$destroy',function(){
DashboardRefreshService.stopAutoRefresh();
});
}]);
})();