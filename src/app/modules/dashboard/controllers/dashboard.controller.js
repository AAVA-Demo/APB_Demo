(function(){
'use strict';
angular.module('creditCardApp.dashboard')
.controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
$scope.kpis={};
$scope.loading=true;
$scope.error=null;
function loadKPIs(){
$scope.loading=true;
DashboardService.loadDashboardKPIs().then(function(data){
$scope.kpis=data;
$scope.loading=false;
$scope.error=null;
},function(err){
$scope.error='Failed to load dashboard data. Please try again.';
$scope.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();