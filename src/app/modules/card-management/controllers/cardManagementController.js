(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['cardManagementService','cardSwitchService','creditCardDataFactory','$scope',function(cardManagementService,cardSwitchService,creditCardDataFactory,$scope){
var vm=this;
vm.cards=[];
vm.activeCard=null;
vm.cardSpendAnalysis=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
cardManagementService.loadUserCards().then(function(cards){
vm.cards=cards;
$scope.cards=cards;
vm.loading=false;}).catch(function(error){
vm.error='Failed to load cards';
vm.loading=false;});}
vm.selectCard=function(cardId){
cardSwitchService.setActiveCard(cardId);
vm.activeCard=vm.cards.find(function(c){return c.cardId===cardId;});
creditCardDataFactory.getCardSpendAnalysis(cardId).then(function(analysis){
vm.cardSpendAnalysis=analysis;}).catch(function(error){
vm.cardSpendAnalysis=null;});};
loadCards();
}]);
})();