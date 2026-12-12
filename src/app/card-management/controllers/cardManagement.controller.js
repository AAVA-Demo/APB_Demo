(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','CardManagementService','CardStateFactory','TransactionService','AuthService',function($scope,CardManagementService,CardStateFactory,TransactionService,AuthService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.loading=true;
AuthService.getToken().then(function(token){
return CardManagementService.getAllCards();
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
var activeCardId=CardStateFactory.getActiveCard();
if(activeCardId){
vm.selectCard(activeCardId);
}
$scope.$apply();
}).catch(function(error){
console.error('Error loading cards:',error);
vm.loading=false;
});
vm.selectCard=function(cardId){
CardStateFactory.setActiveCard(cardId);
vm.selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
TransactionService.getCardTransactions(cardId).then(function(analysis){
vm.spendAnalysis=analysis;
$scope.$apply();
});
};
}]);
})();