(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['CardRepositoryService','CardTransactionService','CardComparisonFactory','$q',function(CardRepositoryService,CardTransactionService,CardComparisonFactory,$q){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparisonData=null;
vm.loading=true;
vm.error=null;
vm.searchTerm='';
vm.toggleCardSelection=toggleCardSelection;
vm.compareSelectedCards=compareSelectedCards;
function loadCards(){
vm.loading=true;
vm.error=null;
CardRepositoryService.getAllCards().then(function(cards){
var spendingPromises=cards.map(function(card){
return CardTransactionService.getCardSpending(card.cardId).then(function(spending){
card.monthlySpend=spending.monthlySpend;
card.transactionCount=spending.transactionCount;
card.lastTransactionDate=spending.lastTransactionDate;
card.utilization=card.creditLimit>0?((card.outstandingAmount/card.creditLimit)*100).toFixed(2):0;
return card;
});
});
return $q.all(spendingPromises);
}).then(function(cardsWithSpending){
vm.cards=cardsWithSpending;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
function toggleCardSelection(card){
var idx=vm.selectedCards.indexOf(card);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card);
}
if(vm.selectedCards.length>1){
compareSelectedCards();
}else{
vm.comparisonData=null;
}
}
function compareSelectedCards(){
if(vm.selectedCards.length>1){
vm.comparisonData=CardComparisonFactory.compareCards(vm.selectedCards);
}
}
loadCards();
}]);
})();