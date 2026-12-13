(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','$q','$interval','CreditCardService','TransactionService',function($scope,$q,$interval,CreditCardService,TransactionService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
vm.error=null;
$q.all([CreditCardService.getAllCards(),TransactionService.getMonthlyTransactions()]).then(function(results){
var cards=results[0];
var transactions=results[1];
var totalCreditLimit=0;
var totalBalance=0;
var monthlySpend=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
totalBalance+=card.balance||0;
});
transactions.forEach(function(txn){
monthlySpend+=txn.amount||0;
});
vm.kpis={
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:totalCreditLimit-totalBalance,
outstandingAmount:totalBalance
};
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboardData();
var refreshInterval=$interval(loadDashboardData,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();