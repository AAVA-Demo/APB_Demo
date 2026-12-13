(function(){
'use strict';
angular.module('creditCard.cardManagement').controller('CardManagementController',['CardManagementService','TransactionService','$scope','$filter',function(CardManagementService,TransactionService,$scope,$filter){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.isLoading=true;
vm.error=null;
vm.selectCard=function(card){
vm.selectedCard=card;
loadSpendAnalysis(card.cardId);
};
function loadSpendAnalysis(cardId){
TransactionService.getCardTransactions(cardId).then(function(transactions){
var currentMonth=new Date().getMonth();
var lastMonth=currentMonth===0?11:currentMonth-1;
var currentMonthTxns=transactions.filter(function(t){
return new Date(t.transactionDate).getMonth()===currentMonth;
});
var lastMonthTxns=transactions.filter(function(t){
return new Date(t.transactionDate).getMonth()===lastMonth;
});
var currentMonthSpend=currentMonthTxns.reduce(function(sum,t){return sum+t.amount;},0);
var lastMonthSpend=lastMonthTxns.reduce(function(sum,t){return sum+t.amount;},0);
var avgSpend=transactions.length>0?transactions.reduce(function(sum,t){return sum+t.amount;},0)/12:0;
vm.spendAnalysis={cardId:cardId,currentMonthSpend:currentMonthSpend,lastMonthSpend:lastMonthSpend,averageMonthlySpend:avgSpend,transactionCount:transactions.length};
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load spend analysis.';
$scope.$apply();
});
}
CardManagementService.loadUserCards().then(function(cards){
vm.cards=cards;
if(cards.length>0){
vm.selectCard(cards[0]);
}
vm.isLoading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.isLoading=false;
$scope.$apply();
});
}]);
})();