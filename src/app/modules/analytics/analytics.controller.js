(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['AnalyticsService','$scope','$timeout',function(AnalyticsService,$scope,$timeout){
var vm=this;
vm.chartData=null;
vm.loading=true;
vm.error=null;
vm.dateRange={start:null,end:null};
vm.applyFilter=applyFilter;
vm.categoryLabels=[];
vm.categoryData=[];
vm.categoryColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.trendLabels=[];
vm.trendData=[];
var debounceTimer=null;
init();
function init(){
loadSpendingData();
}
function loadSpendingData(dateRange){
vm.loading=true;
vm.error=null;
AnalyticsService.loadSpendingData(dateRange).then(function(data){
vm.chartData=data;
prepareCategoryChart(data.categorySpend);
prepareTrendChart(data.monthlyTrends);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics load error:',error);
});
}
function prepareCategoryChart(categorySpend){
vm.categoryLabels=categorySpend.map(function(c){return c.category;});
vm.categoryData=categorySpend.map(function(c){return c.totalAmount;});
$scope.categoryLabels=vm.categoryLabels;
$scope.categoryData=vm.categoryData;
$scope.categoryColors=vm.categoryColors;
}
function prepareTrendChart(monthlyTrends){
vm.trendLabels=monthlyTrends.map(function(t){return t.month;});
vm.trendData=monthlyTrends.map(function(t){return t.totalSpend;});
$scope.trendLabels=vm.trendLabels;
$scope.trendData=[vm.trendData];
$scope.trendSeries=['Monthly Spend'];
}
function applyFilter(){
if(debounceTimer){
$timeout.cancel(debounceTimer);
}
debounceTimer=$timeout(function(){
loadSpendingData(vm.dateRange);
},500);
}
}]);
})();