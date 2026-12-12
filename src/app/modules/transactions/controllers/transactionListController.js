(function() {
'use strict';
angular.module('transactionModule').controller('TransactionListController', ['$scope', '$location', 'TransactionService', 'TransactionFilterService', 'CATEGORY_CONSTANTS', function($scope, $location, TransactionService, TransactionFilterService, CATEGORY_CONSTANTS) {
var vm = this;
vm.transactions = [];
vm.filteredTransactions = [];
vm.isLoading = true;
vm.errorMessage = null;
vm.pagination = {currentPage: 1, pageSize: 10, totalRecords: 0, totalPages: 0};
vm.filterCriteria = {cardIds: [], dateRange: {}, amountRange: {}, categories: [], searchText: '', status: ''};
vm.availableCategories = CATEGORY_CONSTANTS;
vm.loadTransactions = function() {
vm.isLoading = true;
vm.errorMessage = null;
TransactionService.getTransactions(vm.pagination.currentPage, vm.pagination.pageSize).then(function(response) {
vm.transactions = response.transactions;
vm.pagination.totalRecords = response.totalRecords;
vm.pagination.totalPages = response.totalPages;
vm.applyFilters();
vm.isLoading = false;
}).catch(function(error) {
vm.errorMessage = 'Failed to load transactions. Please try again.';
vm.isLoading = false;
});
};
vm.applyFilters = function() {
vm.filteredTransactions = TransactionFilterService.applyFilters(vm.transactions, vm.filterCriteria);
};
vm.clearFilters = function() {
vm.filterCriteria = {cardIds: [], dateRange: {}, amountRange: {}, categories: [], searchText: '', status: ''};
vm.applyFilters();
};
vm.viewTransactionDetail = function(transactionId) {
$location.path('/transactions/' + transactionId);
};
vm.changePage = function(page) {
vm.pagination.currentPage = page;
vm.loadTransactions();
};
vm.loadTransactions();
$scope.$watch('vm.filterCriteria', function(newVal, oldVal) {
if (newVal !== oldVal) {
vm.applyFilters();
}
}, true);
}]);
})();