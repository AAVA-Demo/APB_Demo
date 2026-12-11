(function(){
'use strict';
angular.module('cardManagement.module').controller('cardManagementController',['$scope','cardApiFactory','cardManagementService',function($scope,cardApiFactory,cardManagementService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.transactions=[];
vm.spendSummary=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
vm.error=null;
cardApiFactory.getAllCards().then(function(cards){
vm.cards=cards;
cardManagementService.cacheCards(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards.';
vm.loading=false;
});
}
vm.selectCard=function(cardId){
vm.selectedCard=cardManagementService.setSelectedCard(cardId);
cardApiFactory.getCardTransactions(cardId).then(function(transactions){
vm.transactions=transactions;
vm.spendSummary=cardManagementService.calculateSpendSummary(transactions);
},function(error){
vm.error='Failed to load transactions for selected card.';
});
};
vm.isSelected=function(cardId){
return vm.selectedCard&&vm.selectedCard.cardId===cardId;
};
loadCards();
}]);
})();