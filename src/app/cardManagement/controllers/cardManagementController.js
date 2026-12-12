(function(){
'use strict';
angular.module('cardManagementModule').controller('cardManagementController',['$scope','$filter','cardPortfolioService',function($scope,$filter,cardPortfolioService){
var vm=this;
vm.portfolio={};
vm.cards=[];
vm.filteredCards=[];
vm.selectedCards=[];
vm.filterCriteria={cardType:'',minAvailableCredit:0};
vm.loading=true;
vm.error=null;
vm.toggleCardSelection=toggleCardSelection;
vm.applyFilter=applyFilter;
vm.clearFilter=clearFilter;
vm.isCardSelected=isCardSelected;
function loadCards(){
cardPortfolioService.getCards().then(function(portfolio){
vm.portfolio=portfolio;
vm.cards=portfolio.cards||[];
vm.filteredCards=vm.cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
function toggleCardSelection(card){
var index=vm.selectedCards.findIndex(function(c){return c.cardId===card.cardId;});
if(index>-1){
vm.selectedCards.splice(index,1);
}else{
vm.selectedCards.push(card);
}
}
function isCardSelected(card){
return vm.selectedCards.some(function(c){return c.cardId===card.cardId;});
}
function applyFilter(){
vm.filteredCards=$filter('cardFilter')(vm.cards,vm.filterCriteria);
}
function clearFilter(){
vm.filterCriteria={cardType:'',minAvailableCredit:0};
vm.filteredCards=vm.cards;
}
function init(){
loadCards();
}
init();
}]);
})();