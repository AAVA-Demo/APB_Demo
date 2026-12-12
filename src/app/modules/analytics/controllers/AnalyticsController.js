(function() {
'use strict';
angular.module('spendingAnalytics')
.controller('AnalyticsController', ['$scope', 'AnalyticsEngine', 'TransactionService', function($scope, AnalyticsEngine, TransactionService) {
var vm = this;
vm.categoryData = [];
vm.trendData = [];
vm.loading = true;
vm.error = null;
vm.categoryChartLabels = [];
vm.categoryChartData = [];
vm.trendChartLabels = [];
vm.trendChartData = [];
vm.init = function() {
TransactionService.getTransactions().then(function(transactions) {
var analytics = AnalyticsEngine.getSpendingAnalytics(transactions);
vm.categoryData = analytics.categorySpending;
vm.trendData = analytics.monthlyTrends;
$scope.categoryData = analytics.categorySpending;
$scope.trendData = analytics.monthlyTrends;
vm.prepareCategoryChart();
vm.prepareTrendChart();
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load analytics data. Please try again.';
vm.loading = false;
});
};
vm.prepareCategoryChart = function() {
vm.categoryChartLabels = vm.categoryData.map(function(item) { return item.category; });
vm.categoryChartData = vm.categoryData.map(function(item) { return item.totalAmount; });
};
vm.prepareTrendChart = function() {
vm.trendChartLabels = vm.trendData.map(function(item) { return item.month + ' ' + item.year; });
vm.trendChartData = vm.trendData.map(function(item) { return item.totalSpend; });
};
vm.init();
}]);
})();