(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','DashboardService','DataRefreshService',function($scope,DashboardService,DataRefreshService){
const vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
const userId='user123';
function loadKPIs(){
DashboardService.getKPIs(userId).then(function(data){
vm.kpis=data;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
}
loadKPIs();
const refreshInterval=DataRefreshService.startPolling(userId,30000,function(data){
vm.kpis=data;
$scope.$apply();
});
$scope.$on('$destroy',function(){
DataRefreshService.stopPolling();
});
}]);
})();