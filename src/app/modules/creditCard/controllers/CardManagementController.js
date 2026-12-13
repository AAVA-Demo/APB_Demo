(function(){
'use strict';
angular.module('creditCardModule').controller('CardManagementController',CardManagementController);
CardManagementController.$inject=['CreditCardDataService','SpendAnalysisService','CardManagementFactory','$scope','$routeParams'];
function CardManagementController(CreditCardDataService,SpendAnalysisService,CardManagementFactory,$scope,$routeParams){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardTrends=[];
vm.loading=true;
vm.error=null;
vm.selectCard=selectCard;
vm.sortBy=sortBy;
vm.filterByStatus=filterByStatus;
vm.sortField='cardId';
vm.sortReverse=false;
vm.statusFilter='All';
activate();
function activate(){
if($routeParams.cardId){
loadCardDetails($routeParams.cardId);}else{
loadAllCards();}}
function loadAllCards(){
vm.loading=true;
CreditCardDataService.getAllCards().then(function(data){
vm.cards=data;
vm.loading=false;},function(error){
vm.error='Failed to load cards';
vm.loading=false;});}
function loadCardDetails(cardId){
vm.loading=true;
CreditCardDataService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
return SpendAnalysisService.getMonthlyTrends(cardId);}).then(function(trends){
vm.selectedCardTrends=trends;
vm.loading=false;},function(error){
vm.error='Failed to load card details';
vm.loading=false;});}
function selectCard(cardId){
loadCardDetails(cardId);}
function sortBy(field){
if(vm.sortField===field){
vm.sortReverse=!vm.sortReverse;}else{
vm.sortField=field;
vm.sortReverse=false;}
vm.cards=CardManagementFactory.sortCards(vm.cards,vm.sortField,vm.sortReverse);}
function filterByStatus(status){
vm.statusFilter=status;
loadAllCards();}}
})();