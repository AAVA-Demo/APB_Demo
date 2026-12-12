(function(){
'use strict';
angular.module('creditCard.multiManagement').controller('CardManagementController',CardManagementController);
CardManagementController.$inject=['CardManagementService','AuthService','$scope'];
function CardManagementController(CardManagementService,AuthService,$scope){
const vm=this;
vm.portfolio={};
vm.selectedCard=null;
vm.cardDetails=null;
vm.loading=true;
vm.error=null;
vm.selectCard=selectCard;
activate();
function activate(){
const userId=AuthService.getUserId();
loadCards(userId);
}
function loadCards(userId){
vm.loading=true;
CardManagementService.getUserCards(userId).then(portfolio=>{
vm.portfolio=portfolio;
vm.selectedCard=portfolio.selectedCard;
if(vm.selectedCard){selectCard(vm.selectedCard.cardId);}
vm.loading=false;
}).catch(err=>{vm.error='Failed to load cards';vm.loading=false;});
}
function selectCard(cardId){
CardManagementService.getCardDetails(cardId,vm.portfolio.cards).then(details=>{
vm.selectedCard=details.card;
vm.cardDetails=details.usagePattern;
}).catch(err=>vm.error='Failed to load card details');
}
}
})();