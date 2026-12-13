(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','TransactionDataService','TransactionProcessingService',function($scope,TransactionDataService,TransactionProcessingService){
const vm=this;
vm.transactions=[];
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.init=function(){
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
TransactionDataService.getTransactions().then(transactions=>{
vm.transactions=transactions;
const processed=TransactionProcessingService.processTransactions(transactions);
vm.categoryData=processed.categorySpend;
vm.trendData=processed.monthlyTrends;
vm.loading=false;}).catch(error=>{
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics load error:',error);});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category===vm.selectedCategory?null:category;
};
vm.getFilteredTransactions=function(){
if(!vm.selectedCategory)return vm.transactions;
return vm.transactions.filter(txn=>txn.category===vm.selectedCategory);
};
vm.formatCurrency=function(amount){
return'₹'+amount.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
};
vm.formatDate=function(date){
return new Date(date).toLocaleDateString('en-IN');
};
vm.init();
}]);
AnalyticsController.$inject=['$scope','TransactionDataService','TransactionProcessingService'];
})();