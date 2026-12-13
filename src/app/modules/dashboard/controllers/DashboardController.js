(function(){
'use strict';
angular.module('dashboard.module').controller('DashboardController',['$scope','$interval','CreditCardService','TransactionService','KPICalculatorFactory','NotificationService',function($scope,$interval,CreditCardService,TransactionService,KPICalculatorFactory,NotificationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.refreshData=refreshData;
function init(){
refreshData();
var refreshInterval=$interval(refreshData,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}
function refreshData(){
vm.loading=true;
var cardsPromise=CreditCardService.getCards();
var transactionsPromise=TransactionService.getTransactions(getCurrentMonth());
Promise.all([cardsPromise,transactionsPromise]).then(function(results){
var cards=results[0];
var transactions=results[1];
vm.kpis=KPICalculatorFactory.calculateKPIs(cards,transactions);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
NotificationService.error('Failed to load dashboard data');
vm.loading=false;
$scope.$apply();
});
}
function getCurrentMonth(){
var now=new Date();
return now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
}
init();
}]);
})();