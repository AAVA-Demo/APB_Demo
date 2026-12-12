(function(){
'use strict';
angular.module('creditCardApp.cardManagement').controller('CardManagementController',['CreditCardDataFactory','UserProfileService','$scope','$location','$routeParams',function(CreditCardDataFactory,UserProfileService,$scope,$location,$routeParams){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
UserProfileService.getCardIds().then(function(cardIds){
return CreditCardDataFactory.fetchCardsByIds(cardIds);}).then(function(cards){
vm.cards=cards;
vm.loading=false;
if($routeParams.cardId){
vm.loadCardDetail($routeParams.cardId);}},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;});};
vm.loadCardDetail=function(cardId){
CreditCardDataFactory.fetchCardById(cardId).then(function(card){
vm.selectedCard=card;},function(error){
vm.error='Failed to load card details.';});};
vm.showCardDetail=function(cardId){
$location.path('/cards/'+cardId);};
vm.loadCards();
}]);
})();