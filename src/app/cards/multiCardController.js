(function(){
'use strict';
angular.module('creditCardApp').controller('MultiCardController',['cardManagerService','transactionDataFactory','$scope',function(cardManagerService,transactionDataFactory,$scope){
var vm=this;
vm.cards=[];
vm.selectedCardId=null;
vm.selectedCardSpend=null;
vm.filterCriteria={};
vm.isLoading=true;
function init(){
vm.isLoading=true;
cardManagerService.loadAllCards().then(function(cards){
vm.cards=cards;
vm.isLoading=false;
}).catch(function(error){
vm.isLoading=false;
console.error('Error loading cards:',error);
});
}
vm.selectCard=function(cardId){
cardManagerService.selectCard(cardId);
vm.selectedCardId=cardId;
transactionDataFactory.getCardTransactions(cardId).then(function(spend){
vm.selectedCardSpend=spend;
});
};
vm.applyFilter=function(criteria){
vm.filterCriteria=criteria;
cardManagerService.setFilter(criteria);
};
init();
}]);
})();