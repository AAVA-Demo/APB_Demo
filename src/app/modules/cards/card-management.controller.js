(function(){
'use strict';
angular.module('cards').controller('CardManagementController',['$scope','CardSelectionService','CardDataFactory',function($scope,CardSelectionService,CardDataFactory){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
CardDataFactory.fetchAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
CardSelectionService.selectCard(card.cardId,card);
vm.selectedCard=card;
};
$scope.$on('cardSelected',function(event,data){
vm.selectedCard=data.card;
});
loadCards();
}]);
})();