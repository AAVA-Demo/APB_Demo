(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','cardManagementService',function($scope,cardManagementService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
vm.error=null;
cardManagementService.fetchUserCards().then(function(cards){
vm.cards=cards;
vm.selectedCard=cards.find(function(c){return c.isActive;})||cards[0];
vm.loading=false;}).catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;});}
vm.selectCard=function(card){
cardManagementService.setActiveCard(card.cardId);
vm.cards.forEach(function(c){c.isActive=(c.cardId===card.cardId);});
vm.selectedCard=card;};
loadCards();
}]);
})();