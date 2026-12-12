(function(){
'use strict';
angular.module('creditCardApp.multiCardManagement',['ngRoute','ui.bootstrap']).controller('MultiCardController',['CreditCardDataFactory','UserProfileService','$scope','$location',function(CreditCardDataFactory,UserProfileService,$scope,$location){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparisonData=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
UserProfileService.getUserProfile().then(function(profile){
var cardIds=profile.cardIds||[];
return CreditCardDataFactory.fetchCardsByIds(cardIds);}).then(function(cards){
vm.cards=cards.map(function(card){
card.selected=false;
card.utilizationRate=card.creditLimit>0?((card.creditLimit-card.availableCredit)/card.creditLimit*100).toFixed(2):0;
return card;});
vm.loading=false;},function(error){
vm.error='Failed to load credit cards.';
vm.loading=false;});};
vm.toggleCardSelection=function(card){
card.selected=!card.selected;
vm.selectedCards=vm.cards.filter(function(c){return c.selected;});};
vm.compareCards=function(){
if(vm.selectedCards.length<2){
alert('Please select at least 2 cards to compare.');
return;}
vm.comparisonData={cards:vm.selectedCards,comparisonMetrics:{creditLimit:vm.selectedCards.map(function(c){return c.creditLimit;}),utilizationRate:vm.selectedCards.map(function(c){return c.utilizationRate;}),monthlySpend:vm.selectedCards.map(function(c){return c.monthlySpend||0;})}};
$location.path('/cards/compare');};
vm.loadCards();
}]);
})();