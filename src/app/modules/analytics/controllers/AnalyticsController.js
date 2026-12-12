(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService','$filter',function($scope,AnalyticsService,$filter){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.dateRange={startDate:null,endDate:null};
vm.categoryChartData=null;
vm.trendChartData=null;
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
var dateRange=vm.dateRange;
if(!dateRange.startDate){
var sixMonthsAgo=new Date();
sixMonthsAgo.setMonth(sixMonthsAgo.getMonth()-6);
dateRange.startDate=sixMonthsAgo.toISOString().split('T')[0];
}
if(!dateRange.endDate){
dateRange.endDate=new Date().toISOString().split('T')[0];
}
AnalyticsService.getSpendingAnalytics(dateRange).then(function(data){
vm.analyticsData=data;
vm.prepareCategoryChart();
vm.prepareTrendChart();
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.prepareCategoryChart=function(){
if(!vm.analyticsData||!vm.analyticsData.categorySpends)return;
var labels=vm.analyticsData.categorySpends.map(function(cat){return cat.category;});
var data=vm.analyticsData.categorySpends.map(function(cat){return cat.totalAmount;});
vm.categoryChartData={
labels:labels,
datasets:[{
label:'Spending by Category',
data:data,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
};
};
vm.prepareTrendChart=function(){
if(!vm.analyticsData||!vm.analyticsData.monthlyTrends)return;
var labels=vm.analyticsData.monthlyTrends.map(function(trend){return trend.month;});
var data=vm.analyticsData.monthlyTrends.map(function(trend){return trend.totalSpend;});
vm.trendChartData={
labels:labels,
datasets:[{
label:'Monthly Spend Trend',
data:data,
backgroundColor:'rgba(54,162,235,0.2)',
borderColor:'rgba(54,162,235,1)',
borderWidth:2,
fill:true
}]
};
};
vm.drillDownCategory=function(category){
vm.selectedCategory=category;
if(!vm.analyticsData||!vm.analyticsData.transactions)return;
vm.filteredTransactions=vm.analyticsData.transactions.filter(function(txn){
return txn.category===category;
});
};
vm.clearDrillDown=function(){
vm.selectedCategory=null;
vm.filteredTransactions=[];
};
vm.applyDateFilter=function(){
vm.loadAnalytics();
};
vm.loadAnalytics();
}]);
})();