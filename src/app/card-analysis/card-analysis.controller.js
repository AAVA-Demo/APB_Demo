(function(){
'use strict';
angular.module('creditCardApp').controller('CardAnalysisController',['$scope','CardAnalyticsService','CreditCardDataFactory',function($scope,CardAnalyticsService,CreditCardDataFactory){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.onCardSelected=function(cardId){
vm.selectedCard=cardId;
loadCardAnalytics(cardId);
};
function loadCardAnalytics(cardId){
vm.loading=true;
CardAnalyticsService.getCardAnalytics(cardId).then(function(data){
vm.analytics=data;
$scope.analytics=data;
vm.loading=false;
},function(error){
vm.error='Failed to load card analytics';
vm.loading=false;
});
}
function init(){
CreditCardDataFactory.getAllCards().then(function(cards){
vm.cards=cards;
if(cards.length>0){
vm.selectedCard=cards[0].cardId;
loadCardAnalytics(cards[0].cardId);
}
});
}
init();
}]);
})();