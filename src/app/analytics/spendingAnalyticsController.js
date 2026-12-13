(function(){
'use strict';
angular.module('analyticsModule').controller('SpendingAnalyticsController',['AnalyticsService','TransactionService','$scope','$filter',function(AnalyticsService,TransactionService,$scope,$filter){
const vm=this;
vm.loading=true;
vm.error=null;
vm.categoryData=[];
vm.trendData=[];
vm.transactions=[];
vm.selectedCategory=null;
vm.chartData=null;
vm.trendChartData=null;
const now=new Date();
const twelveMonthsAgo=new Date(now.getFullYear(),now.getMonth()-12,1);
vm.dateRange={from:twelveMonthsAgo.toISOString().substring(0,10),to:now.toISOString().substring(0,10)};
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getCategorySpending(vm.dateRange).then(function(result){
vm.categoryData=result.categoryData;
vm.totalSpend=result.totalSpend;
vm.chartData={
labels:result.categoryData.map(function(c){return c.category;}),
datasets:[{label:'Spending by Category',data:result.categoryData.map(function(c){return c.totalAmount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
};
return AnalyticsService.getMonthlyTrends(vm.dateRange);
}).then(function(trends){
vm.trendData=trends;
vm.trendChartData={
labels:trends.map(function(t){return t.month;}),
datasets:[{label:'Monthly Spend',data:trends.map(function(t){return t.totalSpend;}),borderColor:'#36A2EB',fill:false}]
};
vm.loading=false;
vm.error=null;
},function(error){
vm.loading=false;
vm.error='Failed to load analytics data.';
});
}
function loadTransactions(){
vm.loading=true;
TransactionService.getTransactions(vm.dateRange).then(function(transactions){
vm.transactions=transactions;
vm.loading=false;
vm.error=null;
},function(error){
vm.loading=false;
vm.error='Failed to load transactions.';
});
}
if($scope.$parent.vm&&$scope.$parent.vm.selectedCategory){
vm.selectedCategory=$scope.$parent.vm.selectedCategory;
loadTransactions();
}else{
loadAnalytics();
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
AnalyticsService.getTransactionsByCategory(category,vm.dateRange).then(function(transactions){
vm.transactions=transactions;
},function(error){
alert('Failed to filter transactions.');
});
};
vm.clearFilter=function(){
vm.selectedCategory=null;
loadTransactions();
};
}]);
})();