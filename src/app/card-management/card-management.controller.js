(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['CreditCardFactory','CardTransactionService','$scope',function(CreditCardFactory,CardTransactionService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparisonData=null;
vm.loading=true;
vm.error=null;
function loadCards(){
CreditCardFactory.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;$scope.$apply();},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;$scope.$apply();});}
vm.selectCard=function(card){
card.selected=!card.selected;
if(card.selected){
vm.selectedCards.push(card);}else{
var index=vm.selectedCards.findIndex(function(c){return c.cardId===card.cardId;});
if(index>-1)vm.selectedCards.splice(index,1);}
if(vm.selectedCards.length>0){
loadComparison();}};
function loadComparison(){
var cardIds=vm.selectedCards.map(function(c){return c.cardId;});
CardTransactionService.getCardWiseSpend(cardIds).then(function(data){
vm.comparisonData={cards:vm.selectedCards,spendData:data,totalSpend:data.reduce(function(sum,d){return sum+(d.totalSpend||0);},0),avgUtilization:calculateAvgUtilization(vm.selectedCards)};$scope.$apply();},function(error){
console.error('Error loading comparison:',error);});}
function calculateAvgUtilization(cards){
if(cards.length===0)return 0;
var totalUtil=cards.reduce(function(sum,card){
return sum+(card.currentBalance/card.creditLimit*100);},0);
return totalUtil/cards.length;}
loadCards();
}]);
})();