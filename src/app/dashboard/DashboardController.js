(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['KPIAggregationService','DataRefreshService','AuthService','$scope',function(KPIAggregationService,DataRefreshService,AuthService,$scope){
const vm=this;
vm.kpiData={};
vm.loading=true;
vm.error=null;
let refreshInterval=null;
function init(){
const user=AuthService.getCurrentUser();
loadKPIs(user.userId);
refreshInterval=DataRefreshService.startAutoRefresh(user.userId,function(data){
vm.kpiData=data;
$scope.$apply();
},300000);
}
function loadKPIs(userId){
vm.loading=true;
KPIAggregationService.getKPIs(userId)
.then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
$scope.$on('$destroy',function(){
DataRefreshService.stopAutoRefresh(refreshInterval);
});
init();
}]);
})();