(function(){
'use strict';
angular.module('multiCardManagement').controller('CardManagementController',['$scope','$q','$filter','AuthService','CardDataService','CardTransactionService',function($scope,$q,$filter,AuthService,CardDataService,CardTransactionService){
var vm=this;
vm.multiCardData={cards:[],spendingSummaries:[],totalCards:0,totalBalance:0,totalCreditLimit:0};
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.sortBy='balance';
vm.filterType='';
function loadCardData(){
vm.loading=true;
vm.error=null;
AuthService.validateSession().then(function(token){
return $q.all([CardDataService.getAllCards(1,50),CardTransactionService.getCardSpendingSummaries()]);
}).then(function(results){
var cardsData=results[0];
var summaries=results[1];
vm.multiCardData.cards=cardsData.cards||[];
vm.multiCardData.spendingSummaries=summaries;
vm.multiCardData.totalCards=vm.multiCardData.cards.length;
vm.multiCardData.totalBalance=0;
vm.multiCardData.totalCreditLimit=0;
vm.multiCardData.cards.forEach(function(card){
card.availableCredit=card.creditLimit-card.balance;
card.utilizationRate=(card.balance/card.creditLimit)*100;
vm.multiCardData.totalBalance+=card.balance;
vm.multiCardData.totalCreditLimit+=card.creditLimit;
});
vm.loading=false;
},function(error){
vm.error='Failed to load card data';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
CardTransactionService.getCardTransactions(card.cardId).then(function(transactions){
vm.selectedCard.transactions=transactions;
});
};
vm.getFilteredCards=function(){
var filtered=vm.multiCardData.cards;
if(vm.filterType){
filtered=$filter('filter')(filtered,{cardType:vm.filterType});
}
return $filter('orderBy')(filtered,vm.sortBy);
};
loadCardData();
}]);
})();