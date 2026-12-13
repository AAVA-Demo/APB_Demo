(function(){
'use strict';
angular.module('multiCardManagement').controller('CardManagementController',CardManagementController);
CardManagementController.$inject=['$scope','$routeParams','$location','MultiCardService','CardComparisonService'];
function CardManagementController($scope,$routeParams,$location,MultiCardService,CardComparisonService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.comparisonData=[];
vm.loading=true;
vm.error=null;
vm.showComparison=false;
vm.selectCard=selectCard;
vm.compareCards=compareCards;
vm.toggleComparison=toggleComparison;
activate();
function activate(){
if($routeParams.cardId){
loadCardDetail($routeParams.cardId);
}else{
loadAllCards();
}
}
function loadAllCards(){
vm.loading=true;
vm.error=null;
MultiCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
}
function loadCardDetail(cardId){
vm.loading=true;
vm.error=null;
MultiCardService.getAllCards().then(function(cards){
for(var i=0;i<cards.length;i++){
if(cards[i].cardId===cardId){
vm.selectedCard=cards[i];
vm.selectedCard.monthlySpend=calculateMonthlySpend(cards[i]);
break;
}
}
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card details.';
vm.loading=false;
});
}
function selectCard(cardId){
$location.path('/cards/'+cardId);
}
function compareCards(){
vm.comparisonData=CardComparisonService.compareCards(vm.cards);
vm.showComparison=true;
}
function toggleComparison(){
vm.showComparison=!vm.showComparison;
}
function calculateMonthlySpend(card){
return card.creditLimit-card.availableCredit-card.balance;
}
}
})();