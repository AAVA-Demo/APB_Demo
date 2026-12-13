(function(){
'use strict';
angular.module('creditCardApp.cardManagement').controller('CardManagementController',['$scope','CardDetailsService',function($scope,CardDetailsService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
CardDetailsService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
loadCards();
vm.onCardSelect=function(cardId){
CardDetailsService.getCardDetails(cardId).then(function(card){
vm.cards.forEach(function(c){c.selected=false;});
const selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
if(selectedCard){
selectedCard.selected=true;
}
vm.selectedCard=card;
},function(error){
vm.error='Failed to load card details';
});
};
$scope.cards=vm.cards;
$scope.selectedCard=vm.selectedCard;
$scope.loading=vm.loading;
$scope.error=vm.error;
$scope.onCardSelect=vm.onCardSelect;
}]);
})();