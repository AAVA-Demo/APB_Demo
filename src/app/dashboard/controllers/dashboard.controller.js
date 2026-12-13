(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
DashboardService.getKPIs().then(function(data){
vm.kpiData=data;
$scope.kpiData=data;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;});
}
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();