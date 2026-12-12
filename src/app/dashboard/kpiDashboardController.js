(function(){
'use strict';
angular.module('creditCardApp')
.controller('KPIDashboardController',['$scope','DashboardService','$interval',function($scope,DashboardService,$interval){
var vm=this;
$scope.kpis={};
$scope.loading=true;
$scope.error=null;
function loadKPIs(){
$scope.loading=true;
DashboardService.loadKPIs().then(function(kpis){
$scope.kpis=kpis;
$scope.loading=false;
},function(error){
$scope.error='Failed to load dashboard KPIs';
$scope.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();