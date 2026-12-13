(function() {
'use strict';
angular.module('ccAnalyticsModule').controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', 'TransactionDataService', 'DataAggregationFactory', function($scope, $filter, AnalyticsService, TransactionDataService, DataAggregationFactory) {
const vm = this;
vm.categoryData = [];
vm.monthlyTrends = [];
vm.transactions = [];
vm.selectedCategory = '';
vm.loading = true;
vm.categoryChartConfig = null;
vm.trendChartConfig = null;
vm.loadAnalytics = function() {
vm.loading = true;
AnalyticsService.getCategorySpending().then(function(categoryData) {
vm.categoryData = categoryData;
vm.categoryChartConfig = {
chartType: 'pie',
labels: categoryData.map(function(c) { return c.categoryName; }),
datasets: [{
data: categoryData.map(function(c) { return c.totalSpend; }),
backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
}],
options: {responsive: true, maintainAspectRatio: false, legend: {position: 'bottom'}}
};
return AnalyticsService.getMonthlyTrends();
}).then(function(monthlyTrends) {
vm.monthlyTrends = monthlyTrends;
vm.trendChartConfig = {
chartType: 'line',
labels: monthlyTrends.map(function(t) { return t.month; }),
datasets: [{
label: 'Monthly Spend',
data: monthlyTrends.map(function(t) { return t.totalSpend; }),
borderColor: '#36A2EB',
fill: false
}],
options: {responsive: true, maintainAspectRatio: false, scales: {yAxes: [{ticks: {beginAtZero: true}}]}}
};
vm.loading = false;
}).catch(function(error) {
console.error('Error loading analytics:', error);
vm.loading = false;
});
};
vm.onCategoryClick = function(category) {
vm.selectedCategory = category;
TransactionDataService.getTransactionsByCategory(category).then(function(transactions) {
vm.transactions = transactions;
}).catch(function(error) {
console.error('Error loading transactions:', error);
});
};
vm.clearCategoryFilter = function() {
vm.selectedCategory = '';
vm.transactions = [];
};
vm.loadAnalytics();
}]);
})();