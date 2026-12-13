(function() {
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController', ['TransactionService', 'CategorizationService', '$scope', '$filter', AnalyticsController]);
function AnalyticsController(TransactionService, CategorizationService, $scope, $filter) {
var vm = this;
vm.transactions = [];
vm.categoryBreakdown = [];
vm.monthlyTrends = [];
vm.selectedCategory = null;
vm.chartData = {};
vm.loading = true;
vm.error = null;
vm.filterByCategory = filterByCategory;
activate();
function activate() {
loadAnalytics();
}
function loadAnalytics() {
vm.loading = true;
TransactionService.getTransactions().then(function(transactions) {
vm.transactions = transactions;
vm.categoryBreakdown = CategorizationService.getCategoryBreakdown(transactions);
vm.monthlyTrends = calculateMonthlyTrends(transactions);
vm.chartData = prepareChartData();
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load analytics data';
vm.loading = false;
});
}
function calculateMonthlyTrends(transactions) {
var grouped = {};
transactions.forEach(function(txn) {
var date = new Date(txn.date);
var key = date.getFullYear() + '-' + (date.getMonth() + 1);
if (!grouped[key]) {
grouped[key] = {month: $filter('date')(date, 'MMM yyyy'), year: date.getFullYear(), totalSpend: 0, transactions: []};
}
grouped[key].totalSpend += txn.amount;
grouped[key].transactions.push(txn);
});
return Object.keys(grouped).map(function(key) {
return {month: grouped[key].month, year: grouped[key].year, totalSpend: grouped[key].totalSpend, categoryBreakdown: CategorizationService.getCategoryBreakdown(grouped[key].transactions)};
}).sort(function(a, b) { return new Date(a.month) - new Date(b.month); });
}
function prepareChartData() {
var categoryLabels = vm.categoryBreakdown.map(function(c) { return c.categoryName; });
var categoryData = vm.categoryBreakdown.map(function(c) { return c.totalSpend; });
var trendLabels = vm.monthlyTrends.map(function(t) { return t.month; });
var trendData = vm.monthlyTrends.map(function(t) { return t.totalSpend; });
return {category: {labels: categoryLabels, data: categoryData, type: 'pie'}, trend: {labels: trendLabels, data: trendData, type: 'line'}};
}
function filterByCategory(category) {
vm.selectedCategory = category;
}
}
})();