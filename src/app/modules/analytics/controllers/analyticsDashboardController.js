(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsDashboardController',['$scope','AnalyticsService','TransactionService','$filter','$q','SPENDING_CATEGORIES',function($scope,AnalyticsService,TransactionService,$filter,$q,SPENDING_CATEGORIES){
var vm=this;
vm.loading=true;
vm.error=null;
vm.chartData=null;
vm.transactions=[];
vm.categories=SPENDING_CATEGORIES;
vm.selectedCategory=null;
vm.dateRange={startDate:null,endDate:null};
function loadAnalyticsData(){
vm.loading=true;
vm.error=null;
$q.all({
categorySpending:AnalyticsService.getCategoryWiseSpending(vm.dateRange),
transactions:TransactionService.getTransactions(vm.dateRange)
}).then(function(results){
var categoryData=results.categorySpending||[];
vm.transactions=results.transactions||[];
vm.chartData={
labels:categoryData.map(function(cat){return cat.category;}),
data:categoryData.map(function(cat){return cat.totalSpend;}),
colors:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
};
vm.categorySpending=categoryData;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
loadAnalyticsData();
vm.onFilterChange=function(category){
vm.selectedCategory=category;
if(category){
TransactionService.getTransactionsByCategory(category,vm.dateRange).then(function(transactions){
vm.transactions=transactions;
}).catch(function(error){
console.error('Error filtering transactions:',error);
});
}else{
TransactionService.getTransactions(vm.dateRange).then(function(transactions){
vm.transactions=transactions;
}).catch(function(error){
console.error('Error loading transactions:',error);
});
}
};
vm.applyDateFilter=function(){
loadAnalyticsData();
};
vm.clearFilters=function(){
vm.selectedCategory=null;
vm.dateRange={startDate:null,endDate:null};
loadAnalyticsData();
};
vm.refresh=function(){
loadAnalyticsData();
};
}]);
})();