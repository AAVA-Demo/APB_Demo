(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','AnalyticsService','CategoryFilterService',function($scope,AnalyticsService,CategoryFilterService){
var vm=this;
vm.analyticsData=null;
vm.chartData=null;
vm.loading=true;
vm.error=null;
vm.categories=CategoryFilterService.getCategories();
vm.selectedCategory=null;
vm.dateRange={startDate:getDefaultStartDate(),endDate:new Date()};
vm.applyFilter=applyFilter;
function init(){
loadAnalytics();
}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
var criteria={startDate:vm.dateRange.startDate,endDate:vm.dateRange.endDate,category:vm.selectedCategory};
AnalyticsService.getSpendingAnalytics(criteria).then(function(data){
vm.analyticsData=data;
vm.chartData=prepareChartData(data);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
function applyFilter(){
CategoryFilterService.updateFilter(vm.selectedCategory);
loadAnalytics();
}
function prepareChartData(data){
return{categoryLabels:data.categorySpending.map(function(c){return c.category;}),categoryValues:data.categorySpending.map(function(c){return c.totalSpend;}),monthlyLabels:data.monthlyTrends.map(function(m){return m.month;}),monthlyValues:data.monthlyTrends.map(function(m){return m.totalSpend;})};
}
function getDefaultStartDate(){
var date=new Date();
date.setMonth(date.getMonth()-12);
return date;
}
init();
}]);
})();