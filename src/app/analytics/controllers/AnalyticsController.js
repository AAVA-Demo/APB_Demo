(function(){
'use strict';
angular.module('app.analytics')
.controller('AnalyticsController',['$scope','$filter','TransactionDataService','AnalyticsEngineService','ReportGeneratorService','CategoryService',function($scope,$filter,TransactionDataService,AnalyticsEngineService,ReportGeneratorService,CategoryService){
var vm=this;
vm.transactions=[];
vm.filteredTransactions=[];
vm.categoryBreakdown=[];
vm.chartData=null;
vm.loading=true;
vm.error=null;
vm.filters={category:'',dateFrom:null,dateTo:null};
vm.categories=CategoryService.getCategories();
function loadTransactions(){
vm.loading=true;
vm.error=null;
TransactionDataService.fetchTransactions(vm.filters).then(function(transactions){
vm.transactions=transactions;
vm.filteredTransactions=transactions;
applyAnalytics();
vm.loading=false;
},function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
});
}
function applyAnalytics(){
vm.categoryBreakdown=AnalyticsEngineService.analyzeTransactions(vm.filteredTransactions);
vm.chartData=ReportGeneratorService.generateChartData(vm.categoryBreakdown);
}
vm.applyFilters=function(){
vm.filteredTransactions=vm.transactions.filter(function(txn){
var matchCategory=!vm.filters.category||txn.category===vm.filters.category;
var matchDateFrom=!vm.filters.dateFrom||new Date(txn.transactionDate)>=new Date(vm.filters.dateFrom);
var matchDateTo=!vm.filters.dateTo||new Date(txn.transactionDate)<=new Date(vm.filters.dateTo);
return matchCategory&&matchDateFrom&&matchDateTo;
});
applyAnalytics();
};
vm.resetFilters=function(){
vm.filters={category:'',dateFrom:null,dateTo:null};
vm.filteredTransactions=vm.transactions;
applyAnalytics();
};
loadTransactions();
}]);
})();