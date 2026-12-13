(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','CreditCardService','TransactionService',function($scope,CreditCardService,TransactionService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardAnalysis=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
vm.error=null;
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
vm.selectedCardAnalysis=null;
TransactionService.getCardSpendAnalysis(card.cardId).then(function(analysis){
vm.selectedCardAnalysis=analysis;
}).catch(function(error){
vm.error='Failed to load card analysis';
});
};
loadCards();
}]);
})();