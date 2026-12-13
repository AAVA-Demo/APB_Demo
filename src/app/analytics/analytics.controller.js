(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
var vm=this;
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.selectedCategory='';
vm.chartData=null;
vm.trendChartData=null;
function init(){
loadAnalytics();
}
function loadAnalytics(){
AnalyticsService.getCategorySpending().then(function(data){
vm.categorySpending=data;
prepareChartData();
});
AnalyticsService.getMonthlyTrends().then(function(data){
vm.monthlyTrends=data;
prepareTrendChartData();
});
}
function prepareChartData(){
var labels=[];
var data=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.categorySpending.forEach(function(cat){
labels.push(cat.category);
data.push(cat.totalSpend);
});
vm.chartData={
labels:labels,
data:data,
colors:colors,
type:'bar'
};
}
function prepareTrendChartData(){
var labels=[];
var data=[];
vm.monthlyTrends.forEach(function(trend){
labels.push(trend.month);
data.push(trend.totalSpend);
});
vm.trendChartData={
labels:labels,
data:data,
type:'line'
};
}
vm.filterByCategory=function(){
if(vm.selectedCategory){
var filtered=vm.categorySpending.filter(function(cat){
return cat.category===vm.selectedCategory;
});
prepareChartData();
}
};
init();
}]);
})();