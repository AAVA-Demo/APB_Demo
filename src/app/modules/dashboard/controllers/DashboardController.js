(function(){
'use strict';
angular.module('creditCardApp')
.controller('DashboardController',['KPIAggregationService','RealTimeRefreshService','$scope',function(KPIAggregationService,RealTimeRefreshService,$scope){
const vm=this;
vm.dashboardData=null;
vm.isLoading=true;
vm.error=null;
function init(){
loadKPIs();
RealTimeRefreshService.startRefresh(loadKPIs);
}
function loadKPIs(){
KPIAggregationService.getKPIs().then(data=>{vm.dashboardData=data;vm.isLoading=false;}).catch(err=>{vm.error='Failed to load dashboard data';vm.isLoading=false;});
}
$scope.$on('$destroy',()=>{RealTimeRefreshService.stopRefresh();});
init();
}]);
})();