(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','DashboardService','AuthService',function($scope,$interval,DashboardService,AuthService){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
vm.userId=AuthService.getUserId();
var refreshInterval;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
DashboardService.loadKPIs(vm.userId).then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.refresh=function(){
vm.loadDashboard();
};
vm.loadDashboard();
refreshInterval=$interval(function(){
vm.loadDashboard();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();