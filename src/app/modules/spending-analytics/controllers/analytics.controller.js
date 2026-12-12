(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['$scope','TransactionCategorizationService','TransactionDataFactory'];
function AnalyticsController($scope,TransactionCategorizationService,TransactionDataFactory){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.isLoading=true;
vm.errorMessage='';
vm.selectedCardId='card1';
vm.init=init;
function init(){
vm.isLoading=true;
TransactionDataFactory.getTransactions(vm.selectedCardId).then(function(transactions){
var result=TransactionCategorizationService.categorizeAndAggregate(transactions);
vm.categoryData=result.categorySpending;
vm.trendData=result.monthlyTrends;
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load transaction data. Please try again.';
vm.isLoading=false;
});
}
vm.init();
}
})();