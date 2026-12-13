(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$routeParams','CardManagementService','CardAnalyticsService',function($scope,$routeParams,CardManagementService,CardAnalyticsService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardAnalysis=null;
vm.loading=true;
vm.error=null;
vm.filterType='';
vm.comparisonMode=false;
vm.selectedCardsForComparison=[];
function loadCards(){
vm.loading=true;
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
$scope.cards=cards;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load cards';
vm.loading=false;});
}
if($routeParams.cardId){
CardManagementService.getCardById($routeParams.cardId).then(function(card){
vm.selectedCard=card;
$scope.selectedCard=card;
return CardAnalyticsService.getCardSpendAnalysis($routeParams.cardId);}).then(function(analysis){
vm.selectedCardAnalysis=analysis;
$scope.selectedCardAnalysis=analysis;}).catch(function(error){
vm.error='Failed to load card details';});
}else{
loadCards();
}
vm.selectCard=function(card){
vm.selectedCard=card;
CardAnalyticsService.getCardSpendAnalysis(card.cardId).then(function(analysis){
vm.selectedCardAnalysis=analysis;
$scope.selectedCardAnalysis=analysis;});
};
vm.toggleComparison=function(card){
var idx=vm.selectedCardsForComparison.indexOf(card);
if(idx>-1){
vm.selectedCardsForComparison.splice(idx,1);
}else{
vm.selectedCardsForComparison.push(card);
}
};
vm.isSelectedForComparison=function(card){
return vm.selectedCardsForComparison.indexOf(card)>-1;
};
}]);
})();