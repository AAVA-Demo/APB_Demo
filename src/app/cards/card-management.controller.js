(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardManagementController',['$scope','$location','CardRepositoryService','SpendCalculationService','AuthService',function($scope,$location,CardRepositoryService,SpendCalculationService,AuthService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardDetails=null;
vm.loading=true;
vm.error=null;
vm.currentPage=1;
vm.pageSize=10;
function loadCards(){
vm.loading=true;
vm.error=null;
var user=AuthService.getUserContext();
CardRepositoryService.getAllCards(user.userId,vm.currentPage,vm.pageSize).then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
}
vm.selectCard=function(cardId){
vm.selectedCard=cardId;
SpendCalculationService.getCardSpend(cardId).then(function(details){
vm.cardDetails=details;
return CardRepositoryService.getCardById(cardId);
}).then(function(card){
vm.cardDetails.card=card;
$location.path('/cards/'+cardId);
});
};
vm.compareCards=function(){
var comparison=vm.cards.map(function(card){
return{
cardId:card.cardId,
cardName:card.bankName+' '+card.cardType,
creditLimit:card.creditLimit,
availableCredit:card.availableCredit,
currentBalance:card.currentBalance,
monthlySpend:card.monthlySpend||0
};
});
vm.cardComparison=comparison;
};
loadCards();
}]);
})();