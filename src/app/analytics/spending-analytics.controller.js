(function(){
'use strict';
angular.module('analyticsModule').controller('SpendingAnalyticsController',['SpendingAnalyticsService','AuthService','CategoryFilterService','$scope','$filter',function(SpendingAnalyticsService,AuthService,CategoryFilterService,$scope,$filter){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.dateRange={start:new Date(new Date().setMonth(new Date().getMonth()-12)),end:new Date()};
function loadAnalytics(){
vm.loading=true;
var user=AuthService.getCurrentUser();
SpendingAnalyticsService.getSpendingData(user.userId,vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.loading=false;
renderCharts();
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
function renderCharts(){
if(vm.analyticsData){
vm.renderTrendChart();
vm.renderCategoryChart();
}
}
vm.renderTrendChart=function(){
if(!vm.analyticsData||!vm.analyticsData.monthlyTrends)return;
var labels=vm.analyticsData.monthlyTrends.map(function(t){return t.month;});
var data=vm.analyticsData.monthlyTrends.map(function(t){return t.totalSpend;});
vm.trendChartData={labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'rgb(75,192,192)',fill:false}]};
};
vm.renderCategoryChart=function(){
if(!vm.analyticsData||!vm.analyticsData.categoryBreakdown)return;
var labels=vm.analyticsData.categoryBreakdown.map(function(c){return c.category;});
var data=vm.analyticsData.categoryBreakdown.map(function(c){return c.amount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.categoryChartData={labels:labels,datasets:[{data:data,backgroundColor:colors}]};
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
CategoryFilterService.setFilter(category);
};
loadAnalytics();
}]);
})();