(function() {
'use strict';
angular.module('analyticsModule').controller('VisualizationController', ['$scope', '$routeParams', '$filter', 'AnalyticsService', 'TransactionDataService', 'AuthService', function($scope, $routeParams, $filter, AnalyticsService, TransactionDataService, AuthService) {
var vm = this;
vm.categoryData = [];
vm.transactions = [];
vm.selectedCategory = $routeParams.category || null;
vm.isLoading = true;
vm.errorMessage = null;
vm.onCategorySelect = onCategorySelect;
init();
function init() {
AuthService.validateSession()
.then(function(result) {
var userId = result.userId;
if (vm.selectedCategory) {
loadCategoryTransactions(vm.selectedCategory);
} else {
loadCategorySpending(userId);
}
})
.catch(function(error) {
vm.errorMessage = 'Authentication failed.';
vm.isLoading = false;
});
}
function loadCategorySpending(userId) {
vm.isLoading = true;
AnalyticsService.getCategorySpending(userId, null)
.then(function(data) {
vm.categoryData = data.categoryBreakdown;
vm.totalSpend = data.totalSpend;
vm.isLoading = false;
})
.catch(function(error) {
vm.errorMessage = 'Failed to load analytics data.';
vm.isLoading = false;
});
}
function onCategorySelect(category) {
window.location.href = '#/analytics/' + encodeURIComponent(category);
}
function loadCategoryTransactions(category) {
vm.isLoading = true;
TransactionDataService.getTransactionsByCategory(category, null)
.then(function(transactions) {
vm.transactions = transactions;
vm.selectedCategory = category;
vm.isLoading = false;
})
.catch(function(error) {
vm.errorMessage = 'Failed to load transactions.';
vm.isLoading = false;
});
}
}]);
})();