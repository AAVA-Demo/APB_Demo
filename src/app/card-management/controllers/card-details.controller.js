(function(){
'use strict';
angular.module('creditCard.management').controller('CardDetailsController',CardDetailsController);
CardDetailsController.$inject=['CardAggregationService','TransactionService','AnalyticsService','$routeParams','$scope','$location'];
function CardDetailsController(CardAggregationService,TransactionService,AnalyticsService,$routeParams,$scope,$location){
var vm=this;
vm.loading=true;
vm.error=null;
vm.card=null;
vm.transactions=[];
vm.spendAnalysis=null;
vm.cardId=$routeParams.cardId;
vm.init=function(){
vm.loadCardDetails(vm.cardId);
};
vm.loadCardDetails=function(cardId){
vm.loading=true;
vm.error=null;
CardAggregationService.getCardById(cardId).then(function(card){
vm.card=card;
return TransactionService.getTransactionsByCard(cardId);
}).then(function(transactions){
vm.transactions=transactions;
vm.spendAnalysis=AnalyticsService.aggregateByCategory(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
};
vm.goBack=function(){
$location.path('/cards');
};
vm.init();
}
})();