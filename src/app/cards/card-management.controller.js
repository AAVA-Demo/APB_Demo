(function(){
'use strict';
angular.module('app.cards').controller('CardManagementController',CardManagementController);
CardManagementController.$inject=['$scope','$routeParams','CreditCardService'];
function CardManagementController($scope,$routeParams,CreditCardService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
if($routeParams.cardId){
loadCardDetail($routeParams.cardId);
}
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
function loadCardDetail(cardId){
CreditCardService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
},function(error){
vm.error='Card not found';
});
}
vm.selectCard=function(cardId){
window.location.href='#/cards/'+cardId;
};
loadCards();
}
})();