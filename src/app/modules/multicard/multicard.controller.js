(function(){
'use strict';
angular.module('app.multicard').controller('MultiCardController',MultiCardController);
MultiCardController.$inject=['$scope','CardAggregationService','CardComparisonService'];
function MultiCardController($scope,CardAggregationService,CardComparisonService){
var vm=this;
vm.cardPortfolio={};
vm.comparisonMetrics=[];
vm.selectedCardId=null;
vm.loading=true;
vm.error=null;
vm.selectCard=selectCard;
vm.refreshCards=refreshCards;
activate();
function activate(){
loadCards();}
function loadCards(){
vm.loading=true;
vm.error=null;
CardAggregationService.fetchAllCards().then(function(portfolio){
vm.cardPortfolio=portfolio;
vm.comparisonMetrics=CardComparisonService.analyzeCardSpending(portfolio.cards);
if(portfolio.cards.length>0){
vm.selectedCardId=portfolio.cards[0].cardId;}
vm.loading=false;},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;});}
function selectCard(cardId){
vm.selectedCardId=cardId;}
function refreshCards(){
loadCards();}
vm.getSelectedCard=function(){
if(!vm.cardPortfolio.cards)return null;
return vm.cardPortfolio.cards.find(function(card){return card.cardId===vm.selectedCardId;});};
}
})();