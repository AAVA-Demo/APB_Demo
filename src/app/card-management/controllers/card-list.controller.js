(function(){
'use strict';
angular.module('cardManagementModule').controller('CardListController',['$scope','CardManagementService','AuthService',function($scope,CardManagementService,AuthService){
var vm=this;
vm.cards=[];
vm.selectedCardId=null;
vm.isLoading=true;
vm.error=null;
function init(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.isLoading=false;
if(cards.length>0){
vm.selectedCardId=CardManagementService.getSelectedCard()||cards[0].cardId;
CardManagementService.setSelectedCard(vm.selectedCardId);
}
},function(error){
vm.error='Failed to load credit cards';
vm.isLoading=false;
});
}
init();
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
CardManagementService.setSelectedCard(cardId);
};
vm.getSelectedCardDetails=function(){
return vm.cards.find(function(card){return card.cardId===vm.selectedCardId;});
};
}]);
})();