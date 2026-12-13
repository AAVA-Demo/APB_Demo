(function(){
'use strict';
angular.module('creditCardApp').controller('CardDetailController',['$scope','$stateParams','CreditCardDataAPIService','TransactionAPIService',function($scope,$stateParams,CreditCardDataAPIService,TransactionAPIService){
var vm=this;
vm.card=null;
vm.transactions=[];
vm.spendAnalysis={};
vm.isLoading=true;
CreditCardDataAPIService.getCardById($stateParams.cardId).then(function(card){
vm.card=card;
return TransactionAPIService.getCardTransactions(card.cardId);
}).then(function(transactions){
vm.transactions=transactions;
var monthlyMap={};
var total=0;
transactions.forEach(function(t){
var month=new Date(t.transactionDate||t.date).toISOString().substring(0,7);
if(!monthlyMap[month])monthlyMap[month]=0;
monthlyMap[month]+=t.amount;
total+=t.amount;
});
vm.spendAnalysis={
totalSpend:total,
monthlyBreakdown:Object.keys(monthlyMap).sort().map(function(m){return{month:m,amount:monthlyMap[m]};})}
;
vm.isLoading=false;
});
}]);
})();