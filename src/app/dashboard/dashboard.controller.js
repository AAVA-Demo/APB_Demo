(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','DashboardService','RealtimeDataService',function($scope,DashboardService,RealtimeDataService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
DashboardService.getKPIData().then(function(data){
vm.kpiData=data;
$scope.kpiData=data;
vm.loading=false;
RealtimeDataService.startPolling(function(updatedData){
vm.kpiData=updatedData;
$scope.kpiData=updatedData;
});
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.init();
$scope.$on('$destroy',function(){
RealtimeDataService.stopPolling();
});
}]);
})();