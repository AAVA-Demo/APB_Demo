(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['CardManagementService','$scope',function(CardManagementService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardDetails=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
CardManagementService.getAllCards('user1').then(function(cards){
vm.cards=cards;
vm.loading=false;
if(cards.length>0){vm.selectCard(cards[0]);}
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
CardManagementService.getCardDetails(card.cardId).then(function(details){
vm.selectedCardDetails=details;
},function(error){
vm.error='Failed to load card details';
});
};
vm.isSelected=function(card){
return vm.selectedCard&&vm.selectedCard.cardId===card.cardId;
};
vm.loadCards();
}]);
})();