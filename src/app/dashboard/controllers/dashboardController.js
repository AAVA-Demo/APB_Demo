(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','creditCardService','kpiCalculator','$interval',function($scope,creditCardService,kpiCalculator,$interval){
const vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
creditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis=kpiCalculator.computeKPIs(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboardData();
const refreshInterval=$interval(function(){
loadDashboardData();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();