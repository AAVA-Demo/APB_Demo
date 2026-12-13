(function() {
'use strict';
angular.module('analyticsModule')
.controller('AnalyticsController', ['$scope', 'AnalyticsEngineService', '$filter', function($scope, AnalyticsEngineService, $filter) {
var vm = this;
vm.analyticsData = null;
vm.loading = true;
vm.error = null;
vm.dateRange = {
startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
endDate: new Date()
};
vm.categoryChartData = null;
vm.trendChartData = null;
vm.selectedCategory = null;
vm.loadAnalytics = function() {
vm.loading = true;
vm.error = null;
AnalyticsEngineService.getSpendingAnalytics(vm.dateRange).then(function(data) {
vm.analyticsData = data;
vm.prepareCategoryChart();
vm.prepareTrendChart();
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load analytics data. Please try again.';
vm.loading = false;
});
};
vm.prepareCategoryChart = function() {
if (!vm.analyticsData || !vm.analyticsData.categoryBreakdown) return;
var labels = [];
var amounts = [];
var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
vm.analyticsData.categoryBreakdown.forEach(function(cat) {
labels.push(cat.category);
amounts.push(cat.amount);
});
vm.categoryChartData = {
labels: labels,
datasets: [{
label: 'Spending by Category',
data: amounts,
backgroundColor: colors.slice(0, labels.length)
}]
};
};
vm.prepareTrendChart = function() {
if (!vm.analyticsData || !vm.analyticsData.monthlyTrends) return;
var labels = [];
var amounts = [];
vm.analyticsData.monthlyTrends.forEach(function(trend) {
labels.push(trend.month);
amounts.push(trend.totalAmount);
});
vm.trendChartData = {
labels: labels,
datasets: [{
label: 'Monthly Spending Trend',
data: amounts,
backgroundColor: '#36A2EB',
borderColor: '#36A2EB',
fill: false
}]
};
};
vm.filterByCategory = function(category) {
vm.selectedCategory = category;
};
vm.loadAnalytics();
}]);
})();