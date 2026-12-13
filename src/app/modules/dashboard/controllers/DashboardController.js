(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','KpiMonitoringService','NotificationService',function($scope,$interval,KpiMonitoringService,NotificationService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.refreshKPIs=function(){
vm.loading=true;
KpiMonitoringService.fetchKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
NotificationService.showError('Failed to load KPIs');
vm.loading=false;
});
};
vm.refreshKPIs();
const refreshInterval=$interval(vm.refreshKPIs,60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();