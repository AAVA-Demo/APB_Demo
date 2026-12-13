(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardKPIController',['CreditCardDataService','TransactionService','KPICalculationFactory','$scope','$interval',function(CreditCardDataService,TransactionService,KPICalculationFactory,$scope,$interval){
var vm=this;
vm.kpi={};
vm.isLoading=true;
vm.error=null;
function loadKPIs(){
vm.isLoading=true;
vm.error=null;
var cardsPromise=CreditCardDataService.getAllCards();
var transactionsPromise=TransactionService.getMonthlyTransactions();
Promise.all([cardsPromise,transactionsPromise]).then(function(results){
var cards=results[0];
var transactions=results[1];
vm.kpi=KPICalculationFactory.calculateKPIs(cards,transactions);
vm.isLoading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.isLoading=false;
$scope.$apply();
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();