(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$routeParams','CardAnalysisService','CardComparisonFactory',function($scope,$routeParams,CardAnalysisService,CardComparisonFactory){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.comparison=null;
vm.loading=true;
vm.error=null;
vm.showComparison=false;
if($routeParams.cardId){
vm.loadCardDetails($routeParams.cardId);
}else{
vm.loadAllCards();
}
vm.loadAllCards=function(){
vm.loading=true;
vm.error=null;
CardAnalysisService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
};
vm.loadCardDetails=function(cardId){
vm.loading=true;
vm.error=null;
CardAnalysisService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
vm.loading=false;
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
};
vm.triggerComparison=function(){
if(vm.cards.length<2){
alert('At least 2 cards are required for comparison.');
return;
}
vm.comparison=CardComparisonFactory.compare(vm.cards);
vm.showComparison=true;
};
vm.closeComparison=function(){
vm.showComparison=false;
vm.comparison=null;
};
}]);
})();