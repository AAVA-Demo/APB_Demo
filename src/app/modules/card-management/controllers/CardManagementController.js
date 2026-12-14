(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardManagementController',['CardRepositoryService','CardComparisonFactory','$scope',function(CardRepositoryService,CardComparisonFactory,$scope){
const vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparisonData=null;
vm.isLoading=true;
vm.error=null;
vm.toggleCardSelection=toggleCardSelection;
vm.compareCards=compareCards;
vm.clearComparison=clearComparison;
function init(){
CardRepositoryService.getAllCards().then(cards=>{vm.cards=cards;vm.isLoading=false;}).catch(err=>{vm.error='Failed to load cards';vm.isLoading=false;});
}
function toggleCardSelection(card){
const idx=vm.selectedCards.findIndex(c=>c.cardId===card.cardId);
if(idx>-1)vm.selectedCards.splice(idx,1);
else vm.selectedCards.push(card);
}
function compareCards(){
if(vm.selectedCards.length<2){alert('Please select at least 2 cards to compare');return;}
vm.comparisonData=CardComparisonFactory.compare(vm.selectedCards);
}
function clearComparison(){
vm.comparisonData=null;
vm.selectedCards=[];
}
init();
}]);
})();