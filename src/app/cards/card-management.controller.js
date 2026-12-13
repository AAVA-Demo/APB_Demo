(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['CreditCardDataService','CardComparisonFactory','$scope',function(CreditCardDataService,CardComparisonFactory,$scope){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.comparisonData=null;
vm.loading=true;
vm.error=null;
vm.showComparison=false;
function loadCards(){
CreditCardDataService.getAllCards().then(function(data){
vm.cards=data;
vm.loading=false;
},function(err){
vm.error='Failed to load cards';
vm.loading=false;
});
}
loadCards();
vm.selectCard=function(card){
if(vm.selectedCard&&vm.selectedCard.cardId===card.cardId){
vm.selectedCard=null;
vm.spendAnalysis=null;
}else{
vm.selectedCard=card;
CreditCardDataService.getCardSpendAnalysis(card.cardId).then(function(data){
vm.spendAnalysis=data;
});
}
};
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.findIndex(function(c){return c.cardId===card.cardId;});
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card);
}
};
vm.isCardSelected=function(card){
return vm.selectedCards.findIndex(function(c){return c.cardId===card.cardId;})>-1;
};
vm.compareCards=function(){
if(vm.selectedCards.length<2){
alert('Please select at least 2 cards to compare');
return;
}
vm.comparisonData=CardComparisonFactory.compareCards(vm.selectedCards);
vm.showComparison=true;
};
vm.closeComparison=function(){
vm.showComparison=false;
vm.comparisonData=null;
vm.selectedCards=[];
};
}]);
})();