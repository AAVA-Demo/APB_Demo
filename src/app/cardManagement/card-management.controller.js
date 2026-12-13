(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['CardManagementService',function(CardManagementService){
const vm=this;
vm.portfolio=null;
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.selectCard=function(cardId){
CardManagementService.selectCard(cardId).then(function(card){
vm.selectedCard=card;
vm.portfolio.selectedCardId=cardId;
});
};
function init(){
vm.loading=true;
CardManagementService.loadUserCards().then(function(portfolio){
vm.portfolio=portfolio;
if(portfolio.cards&&portfolio.cards.length>0){
vm.selectedCard=portfolio.cards[0];
vm.portfolio.selectedCardId=portfolio.cards[0].cardId;
}
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
init();
}]);
})();