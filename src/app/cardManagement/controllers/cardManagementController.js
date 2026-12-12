(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','CardManagementService',function($scope,CardManagementService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardAnalytics=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
CardManagementService.loadUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
const savedCardId=sessionStorage.getItem('selectedCardId');
if(savedCardId){
vm.selectCard(savedCardId);
}
}).catch(function(err){
vm.error='Failed to load cards';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
CardManagementService.setSelectedCard(cardId).then(function(result){
vm.selectedCard=result.card;
vm.cardAnalytics=result.analytics;
sessionStorage.setItem('selectedCardId',cardId);
}).catch(function(err){
vm.error='Failed to load card analytics';
});
};
vm.isSelected=function(cardId){
return vm.selectedCard && vm.selectedCard.cardId===cardId;
};
vm.init();
}]);
})();