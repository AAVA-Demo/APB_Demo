(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['CardManagementService','$scope',function(CardManagementService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.showModal=false;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
CardManagementService.getUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
vm.showModal=true;
CardManagementService.selectCard(card.cardId);
};
loadCards();
}]);
})();