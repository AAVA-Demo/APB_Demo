(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','$interval','CreditCardService','TransactionService','KpiModel',function($scope,$interval,CreditCardService,TransactionService,KpiModel){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function loadKpiData(){
vm.loading=true;
vm.error=null;
var cardsPromise=CreditCardService.getAllCards();
var spendPromise=TransactionService.getMonthlySpend();
Promise.all([cardsPromise,spendPromise]).then(function(results){
var cards=results[0];
var spendData=results[1];
var totalCreditLimit=cards.reduce(function(sum,card){return sum+card.creditLimit;},0);
var totalOutstanding=cards.reduce(function(sum,card){return sum+card.currentBalance;},0);
var kpiObj={
monthlySpend:spendData.monthlySpend||0,
totalCreditLimit:totalCreditLimit,
availableCredit:totalCreditLimit-totalOutstanding,
outstandingAmount:totalOutstanding,
lastUpdated:new Date()
};
vm.kpiData=new KpiModel(kpiObj);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
}
loadKpiData();
var refreshInterval=$interval(function(){
loadKpiData();
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();