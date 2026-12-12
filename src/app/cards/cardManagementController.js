(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$scope','CardDataFactory','TransactionService','CardDisplayService',function($scope,CardDataFactory,TransactionService,CardDisplayService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardSpending=null;
vm.loading=true;
vm.loadCards=function(){
vm.loading=true;
CardDataFactory.fetchAllCards().then(function(data){
vm.cards=CardDisplayService.formatCards(data);
vm.loading=false;
},function(error){
vm.loading=false;
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
TransactionService.getCardSpending(card.cardId).then(function(data){
vm.cardSpending=data;
});
};
vm.loadCards();
}]);
})();