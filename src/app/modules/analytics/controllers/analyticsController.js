(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','TransactionService','AnalyticsEngine','NotificationService',function($scope,TransactionService,AnalyticsEngine,NotificationService){
var vm=this;
vm.transactions=[];
vm.categoryData=[];
vm.trendData=[];
vm.filteredTransactions=[];
vm.selectedCategory=null;
vm.loading=true;
vm.chartLabels=[];
vm.chartData=[];
vm.chartOptions={responsive:true,maintainAspectRatio:false,onClick:function(event,activeElements){
if(activeElements.length>0){
var index=activeElements[0]._index;
var category=vm.chartLabels[index];
vm.filterByCategory(category);
$scope.$apply();
}
}};
vm.trendChartLabels=[];
vm.trendChartData=[[]];
vm.trendChartSeries=['Monthly Spend'];
vm.trendChartOptions={responsive:true,maintainAspectRatio:false};
function loadAnalytics(){
TransactionService.getTransactions({period:'12months'}).then(function(transactions){
vm.transactions=transactions;
vm.categoryData=AnalyticsEngine.computeCategorySpending(transactions);
vm.trendData=AnalyticsEngine.computeMonthlyTrends(transactions);
vm.chartLabels=vm.categoryData.map(function(c){return c.category;});
vm.chartData=vm.categoryData.map(function(c){return c.totalAmount;});
vm.trendChartLabels=vm.trendData.map(function(t){return t.month;});
vm.trendChartData=[vm.trendData.map(function(t){return t.totalSpend;})];
vm.filteredTransactions=transactions;
vm.loading=false;
},function(error){
NotificationService.showError('Failed to load analytics data');
vm.loading=false;
});
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
vm.filteredTransactions=vm.transactions.filter(function(txn){
return txn.category===category;
});
};
vm.clearFilter=function(){
vm.selectedCategory=null;
vm.filteredTransactions=vm.transactions;
};
loadAnalytics();
}]);
})();