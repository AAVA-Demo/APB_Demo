(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$routeParams','CardDataFactory','CardAnalysisService','CreditCardDataService',function($scope,$routeParams,CardDataFactory,CardAnalysisService,CreditCardDataService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardAnalysis=null;
vm.comparisonData=[];
vm.loading=true;
vm.error=null;
vm.filterText='';
vm.init=function(){
if($routeParams.cardId){
vm.loadCardDetail($routeParams.cardId);
}else{
vm.loadAllCards();
}
};
vm.loadAllCards=function(){
vm.loading=true;
vm.error=null;
CreditCardDataService.getAllCards().then(cards=>{
vm.cards=cards;
vm.comparisonData=CardAnalysisService.compareCards(cards);
vm.loading=false;}).catch(error=>{
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
console.error('Card load error:',error);});
};
vm.loadCardDetail=function(cardId){
vm.loading=true;
vm.error=null;
CardDataFactory.getCardDetails(cardId).then(card=>{
vm.selectedCard=card;
return CardAnalysisService.analyzeCard(cardId);}).then(analysis=>{
vm.cardAnalysis=analysis;
vm.loading=false;}).catch(error=>{
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
console.error('Card detail load error:',error);});
};
vm.selectCard=function(cardId){
window.location.href='#!/cards/'+cardId;
};
vm.filterCards=function(){
if(!vm.filterText)return vm.cards;
const filter=vm.filterText.toLowerCase();
return vm.cards.filter(card=>card.cardName.toLowerCase().includes(filter)||card.cardType.toLowerCase().includes(filter)||card.maskedNumber.includes(filter));
};
vm.formatCurrency=function(amount){
return'₹'+amount.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
};
vm.init();
}]);
CardManagementController.$inject=['$scope','$routeParams','CardDataFactory','CardAnalysisService','CreditCardDataService'];
})();