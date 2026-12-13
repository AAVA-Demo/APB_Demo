(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardKPIController',['CreditCardDataService','TransactionProcessingService','AuthService','$scope','$interval',function(CreditCardDataService,TransactionProcessingService,AuthService,$scope,$interval){
var vm=this;
vm.kpis=[];
vm.loading=true;
vm.error=null;
var userId=AuthService.getUserId();
function loadKPIs(){
vm.loading=true;
vm.error=null;
CreditCardDataService.getAllCards(userId).then(function(cards){
return TransactionProcessingService.getMonthlySpend(userId).then(function(spendData){
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
vm.kpis=[{name:'Monthly Spend',value:spendData.monthlySpend,icon:'glyphicon-usd',unit:'$'},{name:'Total Credit Limit',value:totalCreditLimit,icon:'glyphicon-credit-card',unit:'$'},{name:'Available Credit',value:availableCredit,icon:'glyphicon-ok-circle',unit:'$'},{name:'Outstanding Amount',value:outstandingAmount,icon:'glyphicon-exclamation-sign',unit:'$'}];
vm.loading=false;
});
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,60000);
$scope.$on('$destroy',function(){if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();