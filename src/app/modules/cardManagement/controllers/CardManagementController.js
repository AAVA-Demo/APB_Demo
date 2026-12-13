(function(){
'use strict';
angular.module('cardManagement.module').controller('CardManagementController',['$scope','CreditCardRepositoryService','TransactionHistoryService','SpendAnalysisFactory','TrendCalculationFactory','NotificationService',function($scope,CreditCardRepositoryService,TransactionHistoryService,SpendAnalysisFactory,TrendCalculationFactory,NotificationService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardAnalysis=null;
vm.monthlyTrends=[];
vm.loading=true;
vm.selectCard=selectCard;
function init(){
loadCards();
}
function loadCards(){
vm.loading=true;
CreditCardRepositoryService.getCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
NotificationService.error('Failed to load credit cards');
vm.loading=false;
$scope.$apply();
});
}
function selectCard(cardId){
vm.selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
if(!vm.selectedCard)return;
TransactionHistoryService.getTransactions(cardId).then(function(transactions){
vm.selectedCardAnalysis=SpendAnalysisFactory.analyzeSpend(transactions,vm.selectedCard);
vm.monthlyTrends=TrendCalculationFactory.calculateTrends(transactions);
$scope.$apply();
}).catch(function(error){
NotificationService.error('Failed to load transaction history');
$scope.$apply();
});
}
init();
}]);
})();