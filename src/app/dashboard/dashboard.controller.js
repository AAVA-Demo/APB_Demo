(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController',['CreditCardService','TransactionService','$scope','$interval',function(CreditCardService,TransactionService,$scope,$interval){
var vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:0};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
vm.error=null;
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis.cardCount=cards.length;
vm.kpis.totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
vm.kpis.totalAvailableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
vm.kpis.totalOutstanding=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
return TransactionService.getMonthlySpend();
}).then(function(spendData){
vm.kpis.monthlySpend=spendData.monthlySpend||0;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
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