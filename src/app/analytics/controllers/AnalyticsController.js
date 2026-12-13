(function() {
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataFactory', 'CategorizationService', 'AnalyticsEngineService', 'AuthService', function($scope, $filter, TransactionDataFactory, CategorizationService, AnalyticsEngineService, AuthService) {
var vm = this;
vm.monthlyTrends = [];
vm.categorySpending = [];
vm.loading = true;
vm.error = null;
vm.chartData = {};
function init() {
loadAnalytics();
}
function loadAnalytics() {
var userId = AuthService.getUserId();
var endDate = new Date();
var startDate = new Date();
startDate.setMonth(startDate.getMonth() - 12);
var dateRange = {
startDate: startDate.toISOString().split('T')[0],
endDate: endDate.toISOString().split('T')[0]
};
TransactionDataFactory.getTransactions(userId, dateRange).then(function(transactions) {
var categorizedTransactions = CategorizationService.categorizeTransactions(transactions);
var analytics = AnalyticsEngineService.computeAnalytics(categorizedTransactions);
vm.monthlyTrends = analytics.monthlyTrends.sort(function(a, b) {
return a.month.localeCompare(b.month);
});
vm.categorySpending = analytics.categorySpending.sort(function(a, b) {
return b.totalAmount - a.totalAmount;
});
prepareChartData();
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load analytics data.';
vm.loading = false;
});
}
function prepareChartData() {
vm.chartData.monthlyTrends = {
labels: vm.monthlyTrends.map(function(t) { return t.month; }),
data: vm.monthlyTrends.map(function(t) { return t.totalSpend; }),
type: 'line'
};
vm.chartData.categorySpending = {
labels: vm.categorySpending.map(function(c) { return c.category; }),
data: vm.categorySpending.map(function(c) { return c.totalAmount; }),
type: 'pie'
};
}
init();
}]);
})();