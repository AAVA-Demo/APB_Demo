(function() {
'use strict';
angular.module('spendingAnalytics')
.controller('SpendingAnalyticsController', ['$scope', 'ChartService', 'TransactionDataService', 'SpendingAggregatorFactory', function($scope, ChartService, TransactionDataService, SpendingAggregatorFactory) {
var vm = this;
vm.transactions = [];
vm.categorySpending = [];
vm.loading = true;
vm.error = null;
vm.filterCriteria = {
startDate: null,
endDate: null,
categories: [],
cardIds: []
};
vm.selectedCategory = null;
vm.chartType = 'pie';
vm.availableCategories = [
'Food & Dining',
'Fuel',
'Shopping',
'Travel',
'Entertainment',
'Utilities',
'Healthcare',
'Education',
'Miscellaneous'
];
vm.init = function() {
vm.loadData();
};
vm.loadData = function() {
vm.loading = true;
vm.error = null;
TransactionDataService.getCategorizedTransactions(vm.filterCriteria)
.then(function(transactions) {
vm.transactions = transactions;
vm.categorySpending = SpendingAggregatorFactory.aggregateByCategory(transactions);
vm.loading = false;
})
.catch(function(error) {
vm.error = 'Failed to load spending analytics. Please try again.';
vm.loading = false;
});
};
vm.applyFilters = function() {
vm.loadData();
};
vm.clearFilters = function() {
vm.filterCriteria = {
startDate: null,
endDate: null,
categories: [],
cardIds: []
};
vm.loadData();
};
vm.onCategoryClick = function(category) {
vm.selectedCategory = category;
var filteredTransactions = vm.transactions.filter(function(txn) {
return txn.category === category.category;
});
console.log('Transactions for category:', category.category, filteredTransactions);
};
vm.toggleChartType = function() {
vm.chartType = vm.chartType === 'pie' ? 'bar' : 'pie';
};
vm.init();
}]);
})();