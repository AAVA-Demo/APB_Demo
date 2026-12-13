(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['cardManagementService','creditCardDataFactory','cardSwitchService','$scope',function(cardManagementService,creditCardDataFactory,cardSwitchService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardSpend=null;
vm.isLoading=true;
function init(){
vm.isLoading=true;
cardManagementService.loadUserCards().then(function(cards){
vm.cards=cards;
vm.isLoading=false;
}).catch(function(error){
vm.isLoading=false;
console.error('Error loading cards:',error);
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
cardSwitchService.setActiveCard(card.cardId);
creditCardDataFactory.getCardSpendAnalysis(card.cardId).then(function(spend){
vm.selectedCardSpend=spend;
});
};
$scope.$on('cardSwitched',function(event,cardId){
console.log('Card switched to:',cardId);
});
init();
}]);
})();