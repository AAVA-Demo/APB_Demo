(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','TransactionDataService','CategorizationService','ChartConfigFactory',function($scope,TransactionDataService,CategorizationService,ChartConfigFactory){
var vm=this;
vm.categoryData=[];
vm.monthlyTrends=[];
vm.isLoading=true;
vm.categoryLabels=[];
vm.categoryValues=[];
vm.categoryColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.monthLabels=[];
vm.monthValues=[];
vm.chartConfig={};
vm.drillDownCategory=null;
vm.drillDownTransactions=[];
init();
function init(){
var now=new Date();
var from=new Date(now.getFullYear()-1,now.getMonth(),1).toISOString().split('T')[0];
var to=new Date().toISOString().split('T')[0];
TransactionDataService.getTransactions('user123',{from:from,to:to}).then(function(transactions){
vm.transactions=transactions;
vm.categoryData=CategorizationService.aggregateByCategory(transactions);
vm.monthlyTrends=CategorizationService.aggregateByMonth(transactions);
prepareCategoryChart();
prepareMonthlyChart();
vm.isLoading=false;
},function(error){
vm.isLoading=false;
alert('Failed to load analytics data');
});
}
function prepareCategoryChart(){
vm.categoryLabels=vm.categoryData.map(function(c){return c.category;});
vm.categoryValues=vm.categoryData.map(function(c){return c.totalAmount;});
vm.chartConfig.category=ChartConfigFactory.getChartConfig('categoryPie');
}
function prepareMonthlyChart(){
vm.monthLabels=vm.monthlyTrends.map(function(m){return m.month;});
vm.monthValues=vm.monthlyTrends.map(function(m){return m.totalSpend;});
vm.chartConfig.monthly=ChartConfigFactory.getChartConfig('monthlyLine');
}
$scope.$on('categoryDrillDown',function(event,index){
var category=vm.categoryData[index];
vm.drillDownCategory=category.category;
vm.drillDownTransactions=CategorizationService.filterByCategory(vm.transactions,category.category);
$scope.$apply();
});
$scope.$on('monthDrillDown',function(event,index){
var month=vm.monthlyTrends[index];
alert('Drill-down for month: '+month.month+' with total spend: '+month.totalSpend);
});
}]);
})();