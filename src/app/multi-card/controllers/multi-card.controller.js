(function(){
'use strict';
angular.module('multiCard.module').controller('MultiCardController',['$scope','MultiCardService',function($scope,MultiCardService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
MultiCardService.getUserCards().then(function(cards){
vm.cards=cards;
vm.cards.forEach(function(card){
card.utilizationRate=card.creditLimit>0?((card.outstandingBalance/card.creditLimit)*100).toFixed(2):0;
card.spendRate=card.creditLimit>0?((card.monthlySpend/card.creditLimit)*100).toFixed(2):0;
});
vm.loading=false;
if(vm.cards.length>0){
vm.selectCard(vm.cards[0]);
}
}).catch(function(err){
vm.error='Failed to load credit cards';
vm.loading=false;
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.isSelected=function(card){
return vm.selectedCard&&vm.selectedCard.cardId===card.cardId;
};
vm.loadCards();
}]);
})();