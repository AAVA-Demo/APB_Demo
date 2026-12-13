(function(){
'use strict';
angular.module('creditCardApp.multiCard').controller('MultiCardController',['$scope','MultiCardService','CardDataFactory','CardAnalyticsService',function($scope,MultiCardService,CardDataFactory,CardAnalyticsService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
CardDataFactory.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
if(cards.length>0){
vm.selectCard(cards[0].cardId);
}
},function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
vm.selectCard=function(cardId){
MultiCardService.setSelectedCard(cardId).then(function(card){
vm.selectedCard=card;
return CardAnalyticsService.getSpendAnalysis(cardId);
}).then(function(analysis){
vm.spendAnalysis=analysis;
});
};
$scope.$on('cardUpdated',function(event,card){
vm.selectedCard=card;
});
}]);
})();