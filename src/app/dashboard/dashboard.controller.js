(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','CreditCardDataService','TransactionDataService','KpiAggregationService',function($scope,$interval,CreditCardDataService,TransactionDataService,KpiAggregationService){
var vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
vm.loading=true;
function loadDashboardData(){
vm.loading=true;
CreditCardDataService.fetchAllCards().then(function(cards){
return TransactionDataService.fetchMonthlyTransactions().then(function(transactions){
vm.kpis=KpiAggregationService.aggregateKPIs(cards,transactions);
vm.loading=false;
});
}).catch(function(error){
console.error('Error loading dashboard data:',error);
vm.loading=false;
});
}
loadDashboardData();
var refreshInterval=$interval(function(){
loadDashboardData();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();