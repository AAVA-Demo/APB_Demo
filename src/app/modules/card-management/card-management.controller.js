(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['CardManagementService','TransactionHistoryService','$scope','$routeParams','$location',function(CardManagementService,TransactionHistoryService,$scope,$routeParams,$location){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.transactions=[];
vm.loading=true;
vm.error=null;
vm.selectCard=selectCard;
vm.backToList=backToList;
init();
function init(){
if($routeParams.cardId){
loadCardDetail($routeParams.cardId);
}else{
loadAllCards();
}
}
function loadAllCards(){
vm.loading=true;
vm.error=null;
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
$scope.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
console.error('Card load error:',error);
});
}
function loadCardDetail(cardId){
vm.loading=true;
vm.error=null;
CardManagementService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
$scope.selectedCard=card;
return TransactionHistoryService.getCardTransactions(cardId);
}).then(function(transactions){
vm.transactions=transactions;
$scope.transactions=transactions;
vm.loading=false;
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
console.error('Card detail load error:',error);
});
}
function selectCard(card){
CardManagementService.setSelectedCard(card);
$location.path('/cards/'+card.cardId);
}
function backToList(){
$location.path('/cards');
}
}]);
})();