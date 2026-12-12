(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','CreditCardService','TransactionService',function($scope,$interval,CreditCardService,TransactionService){
var vm=this;
vm.kpiData={};
vm.cards=[];
vm.loading=true;
function loadDashboardData(){
var cardsPromise=CreditCardService.getAllCards();
var transactionsPromise=TransactionService.getMonthlyTransactions();
cardsPromise.then(function(cards){
if(!cards||cards.length===0){
cards=CreditCardService.mockData();
}
vm.cards=cards;
var totalLimit=0,totalAvailable=0,totalOutstanding=0;
angular.forEach(cards,function(card){
totalLimit+=card.totalLimit;
totalAvailable+=card.availableCredit;
totalOutstanding+=card.outstandingAmount;
});
vm.kpiData.totalCreditLimit=totalLimit;
vm.kpiData.availableCredit=totalAvailable;
vm.kpiData.outstandingAmount=totalOutstanding;
},function(error){
var cards=CreditCardService.mockData();
vm.cards=cards;
var totalLimit=0,totalAvailable=0,totalOutstanding=0;
angular.forEach(cards,function(card){
totalLimit+=card.totalLimit;
totalAvailable+=card.availableCredit;
totalOutstanding+=card.outstandingAmount;
});
vm.kpiData.totalCreditLimit=totalLimit;
vm.kpiData.availableCredit=totalAvailable;
vm.kpiData.outstandingAmount=totalOutstanding;
});
transactionsPromise.then(function(data){
if(!data||!data.totalMonthlySpend){
data=TransactionService.mockMonthlyData();
}
vm.kpiData.monthlySpend=data.totalMonthlySpend||0;
if(data.outstandingTotal){
vm.kpiData.outstandingAmount=data.outstandingTotal;
}
},function(error){
var data=TransactionService.mockMonthlyData();
vm.kpiData.monthlySpend=data.totalMonthlySpend||0;
});
vm.kpiData.lastRefreshed=new Date();
vm.loading=false;
}
loadDashboardData();
var refreshInterval=$interval(function(){
loadDashboardData();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();