(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','TransactionService','AnalyticsEngineService',function($scope,TransactionService,AnalyticsEngineService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.chartData={};
vm.loadAnalytics=function(){
vm.loading=true;
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
TransactionService.fetchTransactions(startDate.toISOString(),endDate.toISOString()).then(function(transactions){
vm.analyticsData=AnalyticsEngineService.computeAnalytics(transactions);
$scope.analyticsData=vm.analyticsData;
vm.prepareChartData();
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.prepareChartData=function(){
vm.chartData.monthlyTrend={
labels:vm.analyticsData.monthlySpendTrend.map(function(item){return item.month;}),
data:vm.analyticsData.monthlySpendTrend.map(function(item){return item.totalSpend;}),
type:'line'
};
vm.chartData.cardWise={
labels:vm.analyticsData.cardWiseSpend.map(function(item){return'Card '+item.cardId;}),
data:vm.analyticsData.cardWiseSpend.map(function(item){return item.totalSpend;}),
type:'bar'
};
vm.chartData.categoryWise={
labels:vm.analyticsData.categoryWiseSpend.map(function(item){return item.category;}),
data:vm.analyticsData.categoryWiseSpend.map(function(item){return item.totalSpend;}),
type:'pie'
};
};
vm.loadAnalytics();
}]);
})();