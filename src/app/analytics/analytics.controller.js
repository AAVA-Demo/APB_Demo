(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['AnalyticsService','CategoryFactory','$scope','$filter'];
function AnalyticsController(AnalyticsService,CategoryFactory,$scope,$filter){
var vm=this;
vm.analytics={};
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.categoryChartData=[];
vm.categoryChartLabels=[];
vm.categoryChartColors=[];
vm.monthlyChartData=[];
vm.monthlyChartLabels=[];
vm.filterByCategory=filterByCategory;
vm.clearFilter=clearFilter;
function init(){
loadAnalytics();
}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
AnalyticsService.getSpendingInsights().then(function(data){
vm.analytics=data;
prepareCategoryChart(data.categorySpending);
prepareMonthlyChart(data.monthlyTrends);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics load error:',error);
});
}
function prepareCategoryChart(categorySpending){
vm.categoryChartLabels=categorySpending.map(function(c){return c.category;});
vm.categoryChartData=categorySpending.map(function(c){return c.totalAmount;});
vm.categoryChartColors=categorySpending.map(function(c){return CategoryFactory.getCategoryColor(c.category);});
}
function prepareMonthlyChart(monthlyTrends){
vm.monthlyChartLabels=monthlyTrends.map(function(m){return m.month;});
vm.monthlyChartData=[{data:monthlyTrends.map(function(m){return m.totalSpend;}),label:'Monthly Spend'}];
}
function filterByCategory(category){
vm.selectedCategory=category;
}
function clearFilter(){
vm.selectedCategory=null;
}
}
})();