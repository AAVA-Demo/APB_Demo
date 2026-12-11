(function(){
'use strict';
angular.module('dashboard.module').controller('dashboardController',['$scope','kpiAggregationService','authService',function($scope,kpiAggregationService,authService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
var userId='user123';
function loadKPIs(){
vm.loading=true;
kpiAggregationService.getKPIs(userId).then(function(data){
vm.kpis=data;
$scope.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs';
vm.loading=false;
});
}
loadKPIs();
}]);})();