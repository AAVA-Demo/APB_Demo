(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','DashboardService','NotificationService',function($scope,$interval,DashboardService,NotificationService){
const vm=this;
vm.kpiDashboard=null;
vm.loading=true;
vm.error=false;
vm.loadKPIs=function(){
vm.loading=true;
DashboardService.loadDashboardKPIs().then(function(data){
vm.kpiDashboard=data;
vm.error=data.error||false;
vm.loading=false;
if(!data.error){
NotificationService.success('Dashboard updated successfully');
}
}).catch(function(error){
vm.error=true;
vm.loading=false;
NotificationService.error('Failed to load dashboard data');
});
};
vm.loadKPIs();
const refreshInterval=$interval(function(){
vm.loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();