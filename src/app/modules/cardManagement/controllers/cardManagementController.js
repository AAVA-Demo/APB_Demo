(function(){
'use strict';
angular.module('creditCardApp').controller('cardManagementController',['$scope','cardDataApiFactory','cardFilterService','spendAnalysisService','kpiService',function($scope,cardDataApiFactory,cardFilterService,spendAnalysisService,kpiService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.filteredCards=[];
vm.selectedCard=null;
vm.selectedCardDetails=null;
vm.transactions=[];
vm.filterCriteria={cardTypes:[],issuers:[],statuses:[]};
vm.availableCardTypes=['Visa','MasterCard','Amex'];
vm.availableIssuers=['Bank A','Bank B','Bank C'];
vm.availableStatuses=['Active','Blocked','Expired'];
vm.init=function(){
cardDataApiFactory.getAllCards().then(function(cards){
vm.cards=cards;
vm.filteredCards=cards;
vm.loading=false;
$scope.$apply();
return cardDataApiFactory.getTransactions();
}).then(function(transactions){
vm.transactions=transactions;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load card data. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.applyFilters=function(){
vm.filteredCards=cardFilterService.filterCards(vm.cards,vm.filterCriteria);
};
vm.viewCardDetails=function(card){
vm.selectedCard=card;
const spendSummary=spendAnalysisService.getCardSpendSummary(card.cardId,vm.transactions);
const kpis=kpiService.calculateCardKPIs(card);
vm.selectedCardDetails={card:card,spendSummary:spendSummary,kpis:kpis};
};
vm.clearSelection=function(){
vm.selectedCard=null;
vm.selectedCardDetails=null;
};
vm.init();
}]);
})();