(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardOverviewController',['$scope','$interval','DashboardApiService','KpiAggregationFactory',function($scope,$interval,DashboardApiService,KpiAggregationFactory){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
var userId='user123';
function loadDashboard(){
vm.loading=true;
DashboardApiService.getCardData(userId).then(function(cards){
vm.kpis=KpiAggregationFactory.aggregateKpis(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboard();
var refreshInterval=$interval(function(){
loadDashboard();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();