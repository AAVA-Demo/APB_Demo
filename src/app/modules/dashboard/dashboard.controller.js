(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','CreditCardService','TransactionService','KPIAggregatorFactory','DataRefreshService',function($scope,CreditCardService,TransactionService,KPIAggregatorFactory,DataRefreshService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
vm.error=null;
CreditCardService.getCreditCards().then(function(cards){
return TransactionService.getMonthlyTransactions().then(function(transactions){
vm.kpis=KPIAggregatorFactory.aggregateKPIs(cards,transactions);
vm.loading=false;
});
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadDashboardData();
DataRefreshService.startAutoRefresh(function(){
CreditCardService.getCreditCards().then(function(cards){
return TransactionService.getMonthlyTransactions().then(function(transactions){
vm.kpis=KPIAggregatorFactory.aggregateKPIs(cards,transactions);
});
});
});
$scope.$on('$destroy',function(){
DataRefreshService.stopAutoRefresh();
});
}]);
})();