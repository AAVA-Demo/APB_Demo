(function(){
'use strict';
angular.module('cardManagement').controller('CardListController',CardListController);
CardListController.$inject=['$scope','CardManagementService','CardDataFactory'];
function CardListController($scope,CardManagementService,CardDataFactory){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.isLoading=true;
vm.errorMessage='';
vm.selectCard=selectCard;
vm.init=init;
function init(){
vm.isLoading=true;
CardDataFactory.fetchAllCards().then(function(cards){
vm.cards=cards;
if(cards.length>0){
vm.selectCard(cards[0].cardId);
}
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load credit cards. Please try again.';
vm.isLoading=false;
});
}
function selectCard(cardId){
CardManagementService.selectCard(cardId);
vm.selectedCard=vm.cards.find(function(card){return card.cardId===cardId;});
}
vm.init();
}
})();