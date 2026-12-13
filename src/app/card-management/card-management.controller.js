(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','CardDetailsService','TransactionService',function($scope,CardDetailsService,TransactionService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardSpend=null;
vm.loading=true;
vm.selectCard=selectCard;
function loadCards(){
CardDetailsService.getAllCards().then(function(data){
vm.cards=data;
vm.loading=false;
},function(error){
console.error('Error loading cards:',error);
vm.loading=false;
});
}
function selectCard(card){
vm.selectedCard=card;
TransactionService.getCardSpendAnalysis(card.cardId).then(function(data){
vm.selectedCardSpend=data;
},function(error){
console.error('Error loading card spend analysis:',error);
});
}
loadCards();
}]);
})();