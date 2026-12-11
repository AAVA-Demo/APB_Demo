(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','KpiAggregationService','DataRefreshService','CreditCardDataFactory',function($scope,KpiAggregationService,DataRefreshService,CreditCardDataFactory){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
vm.error=null;
CreditCardDataFactory.getAllCards().then(function(cards){
return KpiAggregationService.calculateKPIs(cards);
}).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
console.error('Dashboard error:',error);
$scope.$apply();
});
}
loadDashboardData();
DataRefreshService.startPolling(function(cards){
KpiAggregationService.calculateKPIs(cards).then(function(kpis){
vm.kpis=kpis;
$scope.$apply();
}).catch(function(error){
console.error('Refresh error:',error);
});
},10000);
$scope.$on('$destroy',function(){
DataRefreshService.stopPolling();
});
}]);
})();