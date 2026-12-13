(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['$scope','$timeout','$filter','TransactionService','AnalyticsService'];
function AnalyticsController($scope,$timeout,$filter,TransactionService,AnalyticsService){
var vm=this;
vm.transactions=[];
vm.categoryData=[];
vm.trendData=[];
vm.filteredTransactions=[];
vm.selectedCategory=null;
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
var filterTimeout;
function loadAnalytics(){
vm.loading=true;
TransactionService.getCategorizedTransactions({period:'last-12-months'}).then(function(transactions){
vm.transactions=transactions;
vm.categoryData=AnalyticsService.aggregateByCategory(transactions);
vm.trendData=AnalyticsService.aggregateByMonth(transactions);
vm.filteredTransactions=transactions;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.updateFilter=function(category){
if(filterTimeout){
$timeout.cancel(filterTimeout);
}
filterTimeout=$timeout(function(){
vm.selectedCategory=category;
vm.filteredTransactions=AnalyticsService.filterTransactions(vm.transactions,vm.selectedCategory,vm.selectedCard);
vm.categoryData=AnalyticsService.aggregateByCategory(vm.filteredTransactions);
},300);
};
vm.clearFilter=function(){
vm.selectedCategory=null;
vm.selectedCard=null;
vm.filteredTransactions=vm.transactions;
vm.categoryData=AnalyticsService.aggregateByCategory(vm.transactions);
};
loadAnalytics();
}
})();