(function(){
'use strict';
angular.module('multiCardManagement').controller('CardManagementController',CardManagementController);
CardManagementController.$inject=['CardManagementService','CardSelectionFactory','$scope'];
function CardManagementController(CardManagementService,CardSelectionFactory,$scope){
var vm=this;
vm.portfolio=null;
vm.activeCard=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
CardManagementService.loadAllCards().then(function(portfolio){
vm.portfolio=portfolio;
if(portfolio.cards.length>0){
var initialCardId=portfolio.activeCardId||portfolio.cards[0].cardId;
CardSelectionFactory.setActiveCard(initialCardId);
vm.activeCard=portfolio.cards.find(function(c){return c.cardId===initialCardId;});
}
vm.loading=false;
},function(err){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
CardSelectionFactory.switchCard(cardId);
vm.activeCard=vm.portfolio.cards.find(function(c){return c.cardId===cardId;});
};
vm.isActive=function(cardId){
return CardSelectionFactory.getActiveCard()===cardId;
};
$scope.$on('cardChanged',function(event,cardId){
vm.activeCard=vm.portfolio?vm.portfolio.cards.find(function(c){return c.cardId===cardId;}):null;
});
vm.loadCards();
}
})();