(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','CreditCardService','TransactionService','DataRefreshFactory',function($scope,CreditCardService,TransactionService,DataRefreshFactory){
var vm=this;
vm.kpis={};
vm.loading=true;
function loadKPIs(){
CreditCardService.getAllCards().then(function(cards){
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
vm.kpis.totalCreditLimit=totalCreditLimit;
vm.kpis.totalAvailableCredit=totalAvailableCredit;
vm.kpis.totalOutstanding=totalOutstanding;
return TransactionService.getMonthlySpend();
}).then(function(monthlySpend){
vm.kpis.monthlySpend=monthlySpend;
vm.kpis.lastUpdated=new Date();
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading KPIs:',error);
vm.loading=false;
});
}
loadKPIs();
DataRefreshFactory.startRefresh(loadKPIs);
$scope.$on('$destroy',function(){
DataRefreshFactory.stopRefresh();
});
}]);
})();