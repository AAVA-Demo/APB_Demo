(function(){
'use strict';
angular.module('creditCardApp')
.controller('KpiDashboardController',['$scope','dashboardService','$interval',function($scope,dashboardService,$interval){
var vm=this;
$scope.kpis={};
$scope.loading=true;
$scope.cards=[];
function loadDashboard(){
$scope.loading=true;
dashboardService.loadKPIs().then(function(kpiData){
$scope.kpis=kpiData;
$scope.loading=false;
},function(error){
$scope.error='Failed to load dashboard data';
$scope.loading=false;
});
}
loadDashboard();
var refreshInterval=$interval(loadDashboard,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();