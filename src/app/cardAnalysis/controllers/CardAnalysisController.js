(function(){
'use strict';
angular.module('creditCardApp.cardAnalysis').controller('CardAnalysisController',CardAnalysisController);
CardAnalysisController.$inject=['CardAnalysisService','CardComparisonService','CreditCardAPIFactory','$scope','$routeParams','$q'];
function CardAnalysisController(CardAnalysisService,CardComparisonService,CreditCardAPIFactory,$scope,$routeParams,$q){
var vm=this;
vm.cardData=null;
vm.allCards=[];
vm.selectedCardId=null;
vm.comparisonMode=false;
vm.selectedCardsForComparison=[];
vm.comparisonData=null;
vm.loading=true;
vm.error=null;
vm.loadCardData=loadCardData;
vm.toggleComparisonMode=toggleComparisonMode;
vm.toggleCardSelection=toggleCardSelection;
vm.compareSelectedCards=compareSelectedCards;
init();
function init(){
CreditCardAPIFactory.getCreditCards().then(function(cards){
vm.allCards=cards;
if($routeParams.cardId){
vm.selectedCardId=$routeParams.cardId;
loadCardData(vm.selectedCardId);
}else if(cards.length>0){
vm.selectedCardId=cards[0].cardId;
loadCardData(vm.selectedCardId);
}else{
vm.loading=false;
}
}).catch(function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
function loadCardData(cardId){
vm.loading=true;
vm.comparisonMode=false;
CardAnalysisService.getCardAnalysis(cardId).then(function(data){
vm.cardData=data;
$scope.cardData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card analysis';
vm.loading=false;
});
}
function toggleComparisonMode(){
vm.comparisonMode=!vm.comparisonMode;
vm.selectedCardsForComparison=[];
vm.comparisonData=null;
}
function toggleCardSelection(cardId){
var idx=vm.selectedCardsForComparison.indexOf(cardId);
if(idx>-1){
vm.selectedCardsForComparison.splice(idx,1);
}else{
if(vm.selectedCardsForComparison.length<5){
vm.selectedCardsForComparison.push(cardId);
}
}
}
function compareSelectedCards(){
if(vm.selectedCardsForComparison.length<2){
alert('Please select at least 2 cards to compare');
return;
}
vm.loading=true;
CardComparisonService.compareCards(vm.selectedCardsForComparison).then(function(data){
vm.comparisonData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to compare cards';
vm.loading=false;
});
}
}
})();