(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['DashboardService','AuthService','$scope','$interval',function(DashboardService,AuthService,$scope,$interval){
var vm=this;
vm.dashboardData=null;
vm.isLoading=false;
vm.error=null;
vm.loadData=function(){
vm.isLoading=true;
vm.error=null;
var userId=AuthService.getUserId();
DashboardService.loadDashboardData(userId).then(function(data){
vm.dashboardData=data;
vm.isLoading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.isLoading=false;
});
};
vm.loadData();
var refreshInterval=$interval(function(){
vm.loadData();
},300000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();