(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','CardManagementService',function($scope,CardManagementService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
CardManagementService.loadAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
if(vm.cards.length>0){
vm.selectCard(vm.cards[0].cardId);
}
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
CardManagementService.selectCard(cardId).then(function(cardDetails){
vm.selectedCard=cardDetails;
},function(error){
vm.error='Failed to load card details.';
});
};
vm.isSelected=function(cardId){
return CardManagementService.getSelectedCardId()===cardId;
};
vm.loadCards();
}]);
})();