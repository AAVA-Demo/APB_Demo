angular.module('creditCardApp').controller('AnalyticsController', ['$scope', 'transactionDataFactory', 'analyticsService', function($scope, transactionDataFactory, analyticsService) {
var vm = this;
vm.transactions = [];
vm.categorySpending = [];
vm.monthlyTrends = [];
vm.loading = true;
vm.error = null;
vm.selectedCategory = null;
vm.init = function() {
transactionDataFactory.fetchTransactions(12).then(function(transactions) {
vm.transactions = transactions;
vm.categorySpending = analyticsService.aggregateByCategory(transactions);
vm.monthlyTrends = analyticsService.calculateMonthlyTrends(transactions);
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load analytics data';
vm.loading = false;
});
};
vm.filterByCategory = function(category) {
vm.selectedCategory = category;
};
vm.getFilteredTransactions = function() {
if (!vm.selectedCategory) {
return vm.transactions;
}
return vm.transactions.filter(function(txn) {
return txn.category === vm.selectedCategory;
});
};
vm.init();
}]);