(function(){
'use strict';
angular.module('dashboardModule')
.controller('dashboardController',['$scope','dashboardService','$interval',function($scope,dashboardService,$interval){
$scope.kpis={};
$scope.cards=[];
$scope.loading=true;
$scope.error=null;
function loadData(){
dashboardService.loadDashboardData().then(function(data){
$scope.kpis=data.kpis;
$scope.cards=data.cards;
$scope.loading=false;
},function(error){
$scope.error='Failed to load dashboard data. Please try again.';
$scope.loading=false;
});
}
loadData();
var refreshInterval=$interval(function(){
dashboardService.refreshData().then(function(data){
$scope.kpis=data.kpis;
$scope.cards=data.cards;
});
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();