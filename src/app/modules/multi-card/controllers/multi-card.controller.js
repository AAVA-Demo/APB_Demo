(function(){
'use strict';
angular.module('multiCardModule').controller('MultiCardController',MultiCardController);
MultiCardController.$inject=['$scope','$location','CardManagementService','CardComparisonService'];
function MultiCardController($scope,$location,CardManagementService,CardComparisonService){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.searchText='';
vm.selectedCards=[];
vm.comparisonData=null;
vm.loadCards=function(){
vm.loading=true;
CardManagementService.loadUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
};
vm.viewCardDetail=function(cardId){
$location.path('/cards/'+cardId);
};
vm.toggleCardSelection=function(card){
const index=vm.selectedCards.findIndex(c=>c.cardId===card.cardId);
if(index>-1){
vm.selectedCards.splice(index,1);
}else{
vm.selectedCards.push(card);
}
if(vm.selectedCards.length>0){
vm.comparisonData=CardComparisonService.compareCards(vm.selectedCards);
}else{
vm.comparisonData=null;
}
};
vm.loadCards();
}
})();