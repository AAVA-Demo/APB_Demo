(function(){
'use strict';
angular.module('cardsModule').controller('CardDetailController',['$scope','$routeParams','CreditCardDataRepository','TransactionDataService','CategorizationFactory','AnalyticsEngineFactory',function($scope,$routeParams,CreditCardDataRepository,TransactionDataService,CategorizationFactory,AnalyticsEngineFactory){
var vm=this;
vm.loading=true;
vm.error=null;
vm.card={};
vm.transactions=[];
vm.categorySpending=[];
vm.cardId=$routeParams.cardId;
vm.loadCardDetails=function(){
vm.loading=true;
vm.error=null;
CreditCardDataRepository.fetchCardById(vm.cardId).then(function(card){
vm.card=card;
return TransactionDataService.fetchTransactions(vm.cardId);
}).then(function(transactions){
var categorized=CategorizationFactory.categorize(transactions);
vm.transactions=categorized;
vm.categorySpending=AnalyticsEngineFactory.aggregateByCategory(categorized);
vm.loading=false;
},function(err){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
};
vm.loadCardDetails();
}]);
})();