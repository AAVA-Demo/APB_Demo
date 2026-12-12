(function(){
'use strict';
angular.module('creditCardApp')
.controller('DashboardController',['$scope','kpiService','$timeout',function($scope,kpiService,$timeout){
var vm=this;
$scope.kpis={};
$scope.loading=true;
$scope.error=null;
function loadKPIs(){
$scope.loading=true;
kpiService.getKPIs().then(function(data){
$scope.kpis=data;
$scope.loading=false;
$scope.error=null;
$timeout(loadKPIs,30000);
},function(error){
$scope.error='Failed to load KPI data';
$scope.loading=false;
});
}
loadKPIs();
}]);
})();