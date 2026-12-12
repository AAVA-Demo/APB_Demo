(function(){
'use strict';
angular.module('creditCardApp')
.controller('DashboardController',['$scope','KPIService','$timeout',function($scope,KPIService,$timeout){
var vm=this;
$scope.kpis={};
$scope.loading=true;
$scope.error=null;
function loadKPIs(){
$scope.loading=true;
KPIService.getKPIs().then(function(kpis){
$scope.kpis=kpis;
$scope.loading=false;
},function(error){
$scope.error='Failed to load KPIs';
$scope.loading=false;
});
}
loadKPIs();
var refreshInterval=$timeout(function refresh(){
loadKPIs();
$timeout(refresh,30000);
},30000);
$scope.$on('$destroy',function(){
$timeout.cancel(refreshInterval);
});
}]);
})();