(function(){
'use strict';
angular.module('creditCard.management',[]).controller('CardManagementController',['CreditCardDataService','TransactionService','$scope',function(CreditCardDataService,TransactionService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparisonData=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
CreditCardDataService.getAllCards()
.then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card);
if(idx>-1){vm.selectedCards.splice(idx,1);}else{vm.selectedCards.push(card);}
};
vm.compareCards=function(){
if(vm.selectedCards.length<2){alert('Select at least 2 cards to compare');return;}
var totalLimit=vm.selectedCards.reduce(function(sum,c){return sum+(c.creditLimit||0);},0);
var totalBalance=vm.selectedCards.reduce(function(sum,c){return sum+(c.currentBalance||0);},0);
var totalAvailable=vm.selectedCards.reduce(function(sum,c){return sum+(c.availableCredit||0);},0);
vm.comparisonData={cards:vm.selectedCards,totalCreditLimit:totalLimit,totalCurrentBalance:totalBalance,totalAvailableCredit:totalAvailable};
};
vm.viewCardDetails=function(card){
CreditCardDataService.getCardSpendAnalysis(card.cardId)
.then(function(analysis){
card.spendAnalysis=analysis;
},function(error){
alert('Failed to load card spend analysis');
});
};
loadCards();
}]);
})();