(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['$scope','TransactionService','AnalyticsFactory',function($scope,TransactionService,AnalyticsFactory){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.chartData=null;
vm.categoryChartData=null;
vm.init=function(){
TransactionService.getTransactions('user123').then(function(transactions){
vm.analytics=AnalyticsFactory.calculateTrends(transactions);
vm.prepareChartData();
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.prepareChartData=function(){
var monthLabels=vm.analytics.monthlyTrends.map(function(t){return t.month;});
var monthData=vm.analytics.monthlyTrends.map(function(t){return t.totalSpend;});
vm.chartData={labels:monthLabels,datasets:[{label:'Monthly Spend',data:monthData,borderColor:'rgb(75,192,192)',backgroundColor:'rgba(75,192,192,0.2)',tension:0.1}]};
var categoryLabels=vm.analytics.categoryBreakdown.map(function(c){return c.category;});
var categoryData=vm.analytics.categoryBreakdown.map(function(c){return c.amount;});
vm.categoryChartData={labels:categoryLabels,datasets:[{label:'Category Spending',data:categoryData,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]};
};
vm.init();
}]);
})();