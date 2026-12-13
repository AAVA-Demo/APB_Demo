(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$scope','cardDataServiceCards','cardFilterService','spendAnalysisService',function($scope,cardDataServiceCards,cardFilterService,spendAnalysisService){
const vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.selectedCard=null;
vm.selectedCardSpend=null;
vm.filter={activeOnly:true,cardType:''};
vm.loading=true;
vm.error=null;
vm.onCardSelect=function(card){
vm.selectedCard=card;
spendAnalysisService.getCardSpend(card.cardId).then(function(spend){
vm.selectedCardSpend=spend;
});
};
vm.applyFilter=function(){
vm.filteredCards=cardFilterService.filterCards(vm.cards,vm.filter);
};
function init(){
cardDataServiceCards.getAllCards().then(function(cards){
vm.cards=cards;
vm.applyFilter();
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load cards';
vm.loading=false;
});
}
init();
}]);
})();