(function(){
'use strict';
angular.module('multiCardModule').controller('MultiCardController',['cardManagerService','transactionDataFactory','$scope',function(cardManagerService,transactionDataFactory,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardSpend=null;
vm.loading=true;
vm.error=null;
vm.filterText='';
function loadCards(){
vm.loading=true;
cardManagerService.loadAllCards().then(function(cards){
vm.cards=cards;
$scope.cards=cards;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load cards';
vm.loading=false;});}
vm.selectCard=function(cardId){
cardManagerService.selectCard(cardId);
vm.selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
transactionDataFactory.getCardTransactions(cardId).then(function(transactions){
var total=transactions.reduce(function(sum,t){return sum+(t.amount||0);},0);
vm.selectedCardSpend={cardId:cardId,monthlySpend:total,transactionCount:transactions.length,transactions:transactions};}).catch(function(error){
vm.selectedCardSpend=null;});};
loadCards();
}]);
})();