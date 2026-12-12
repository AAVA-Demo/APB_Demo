(function(){
'use strict';
angular.module('analytics').controller('AnalyticsDashboardController',['$scope','TransactionService','AnalyticsEngine','CategoryService',function($scope,TransactionService,AnalyticsEngine,CategoryService){
var vm=this;
vm.analytics=null;
vm.isLoading=true;
vm.error=null;
vm.categoryData=null;
vm.trendData=null;
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.allTransactions=[];
vm.filterByCategory=function(category){
vm.selectedCategory=category;
vm.filteredTransactions=vm.allTransactions.filter(function(t){return t.category===category;});
};
vm.clearFilter=function(){
vm.selectedCategory=null;
vm.filteredTransactions=[];
};
function init(){
var dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
TransactionService.getTransactions(null,dateRange).then(function(transactions){
vm.allTransactions=transactions;
var categoryBreakdown=AnalyticsEngine.aggregateByCategory(transactions);
var monthlyTrend=AnalyticsEngine.calculateMonthlyTrend(transactions);
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
vm.analytics={
totalSpend:parseFloat(totalSpend.toFixed(2)),
categoryBreakdown:categoryBreakdown,
monthlyTrend:monthlyTrend,
period:dateRange
};
vm.categoryData={
labels:categoryBreakdown.map(function(c){return c.category;}),
data:categoryBreakdown.map(function(c){return c.amount;}),
colors:categoryBreakdown.map(function(c){return CategoryService.getCategoryColor(c.category);})
};
vm.trendData={
labels:monthlyTrend.map(function(m){return m.month;}),
data:monthlyTrend.map(function(m){return m.amount;})
};
vm.isLoading=false;
}).catch(function(err){
vm.error='Failed to load analytics data. Please try again.';
vm.isLoading=false;
});
}
init();
}]);
})();