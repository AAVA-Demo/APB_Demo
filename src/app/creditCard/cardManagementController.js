(function(){
'use strict';
angular.module('creditCardModule').controller('CardManagementController',['CardService','$scope','$location','$routeParams',function(CardService,$scope,$location,$routeParams){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.spendSummary=null;
function loadCards(){
vm.loading=true;
CardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
vm.error=null;
},function(error){
vm.loading=false;
vm.error='Failed to load credit cards.';
});
}
function loadCardDetails(cardId){
vm.loading=true;
CardService.getCardDetails(cardId).then(function(card){
vm.selectedCard=card;
return CardService.getCardSpendSummary(cardId);
}).then(function(summary){
vm.spendSummary=summary;
vm.loading=false;
vm.error=null;
},function(error){
vm.loading=false;
vm.error='Failed to load card details.';
});
}
if($routeParams.cardId){
loadCardDetails($routeParams.cardId);
}else{
loadCards();
}
vm.viewCardDetails=function(cardId){
$location.path('/cards/'+cardId);
};
vm.deleteCard=function(cardId){
if(confirm('Are you sure you want to delete this card?')){
CardService.deleteCard(cardId).then(function(){
loadCards();
},function(error){
alert('Failed to delete card.');
});
}
};
vm.backToList=function(){
$location.path('/cards');
};
}]);
})();