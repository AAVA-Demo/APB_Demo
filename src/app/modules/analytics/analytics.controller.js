(function() {
'use strict';
angular.module('app.analytics').controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataService', 'CategoryFilterFactory', function($scope, $filter, TransactionDataService, CategoryFilterFactory) {
var vm = this;
vm.transactions = [];
vm.categoryData = [];
vm.trendData = [];
vm.categories = CategoryFilterFactory.getCategories();
vm.selectedCategory = null;
vm.loading = true;
vm.error = null;
TransactionDataService.getCategorizedTransactions('12months').then(function(data) {
vm.transactions = data;
vm.processData();
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load analytics data';
vm.loading = false;
});
vm.processData = function() {
var filteredTransactions = vm.selectedCategory ? vm.transactions.filter(function(t) {return t.category === vm.selectedCategory;}) : vm.transactions;
var categoryMap = {};
var monthMap = {};
filteredTransactions.forEach(function(t) {
if (!categoryMap[t.category]) categoryMap[t.category] = {category: t.category, totalAmount: 0, transactionCount: 0};
categoryMap[t.category].totalAmount += t.amount;
categoryMap[t.category].transactionCount += 1;
var month = t.date.substring(0, 7);
if (!monthMap[month]) monthMap[month] = {month: month, totalSpend: 0};
monthMap[month].totalSpend += t.amount;
});
vm.categoryData = Object.values(categoryMap);
var total = vm.categoryData.reduce(function(sum, c) {return sum + c.totalAmount;}, 0);
vm.categoryData.forEach(function(c) {c.percentage = total > 0 ? ((c.totalAmount / total) * 100).toFixed(2) : 0;});
vm.trendData = Object.values(monthMap).sort(function(a, b) {return a.month.localeCompare(b.month);});
};
vm.filterByCategory = function(category) {
vm.selectedCategory = category;
vm.processData();
};
}]);
})();