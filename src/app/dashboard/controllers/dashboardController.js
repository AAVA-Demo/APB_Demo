(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','DashboardService','AuthService',function($scope,$interval,DashboardService,AuthService){
var vm=this;
vm.kpis=[];
vm.loading=true;
vm.error=null;
vm.userId=AuthService.getUserId();
function loadKPIs(){
vm.loading=true;
DashboardService.getKPIs(vm.userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
AuthService.validateSession().then(function(){
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
});
}]);
})();