(function(){
'use strict';
angular.module('multiCardModule').controller('CardManagementController',['$scope','CardManagementService','TransactionHistoryService',function($scope,CardManagementService,TransactionHistoryService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.transactionData=null;
vm.loading=true;
vm.error=null;
function init(){
CardManagementService.getUserCards().then(function(cards){
vm.cards=cards;
$scope.cards=cards;
if(cards.length>0){
vm.selectedCard=cards[0];
$scope.selectedCard=cards[0];
loadTransactions(cards[0].cardId);
}
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
function loadTransactions(cardId){
TransactionHistoryService.getTransactions(cardId,1,50).then(function(data){
vm.transactionData=data;
$scope.transactionData=data;
},function(error){
vm.error='Failed to load transactions';
});
}
vm.onCardChange=function(card){
vm.selectedCard=card;
$scope.selectedCard=card;
loadTransactions(card.cardId);
};
$scope.$on('cardChanged',function(event,cardId){
var card=vm.cards.find(function(c){return c.cardId===cardId;});
if(card){vm.onCardChange(card);}
});
init();
}]);
angular.module('multiCardModule',[]);
})();