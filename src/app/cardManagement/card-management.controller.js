(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['CardService','AuthService','$scope','$location',function(CardService,AuthService,$scope,$location){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
function loadCards(){
vm.loading=true;
var user=AuthService.getCurrentUser();
CardService.getAllCards(user.userId).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
vm.selectCard=function(cardId){
vm.selectedCard=cardId;
CardService.setSelectedCard(cardId);
$location.path('/cards/'+cardId);
};
vm.compareCards=function(){
CardService.compareCards(vm.cards);
};
loadCards();
}]);
})();