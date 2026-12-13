(function(){
'use strict';
angular.module('cardManagement').controller('CardListController',['$scope','CardManagementService',function($scope,CardManagementService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
CardManagementService.loadUserCards().then(function(cards){
vm.cards=cards;
$scope.cards=cards;
vm.loading=false;
if(cards.length>0){
vm.selectCard(cards[0].cardId);
}
}).catch(function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
const startTime=Date.now();
CardManagementService.selectCard(cardId).then(function(card){
vm.selectedCard=card;
$scope.selectedCard=card;
const elapsed=Date.now()-startTime;
console.log('Card switched in '+elapsed+'ms');
}).catch(function(error){
vm.error='Failed to load card details';
});
};
vm.isSelected=function(cardId){
return vm.selectedCard&&vm.selectedCard.cardId===cardId;
};
vm.init();
}]);
})();