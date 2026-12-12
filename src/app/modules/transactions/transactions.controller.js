(function() {
'use strict';
angular.module('transactionManagement').controller('TransactionController', ['$scope', '$routeParams', '$location', 'TransactionService', 'NotificationService', function($scope, $routeParams, $location, TransactionService, NotificationService) {
const vm = this;
vm.transactions = [];
vm.filteredTransactions = [];
vm.selectedTransaction = null;
vm.loading = true;
vm.filters = {cardIds: [], startDate: null, endDate: null, merchant: '', category: ''};
vm.searchTerm = '';
vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
vm.loadTransactions = function() {
vm.loading = true;
TransactionService.getTransactions(vm.filters).then(data => {
vm.transactions = data;
vm.applySearch();
vm.loading = false;
}).catch(err => {
NotificationService.showError('Failed to load transactions');
vm.loading = false;
});
};
vm.applySearch = function() {
vm.filteredTransactions = TransactionService.applyClientSideFilter(vm.transactions, vm.searchTerm);
};
vm.applyFilters = function() {
vm.loadTransactions();
};
vm.viewDetails = function(transaction) {
$location.path('/transactions/' + transaction.transactionId);
};
if ($routeParams.id) {
TransactionService.getTransactionById($routeParams.id).then(data => {
vm.selectedTransaction = data;
vm.loading = false;
}).catch(err => {
NotificationService.showError('Transaction not found');
vm.loading = false;
});
} else {
vm.loadTransactions();
}
}]);
})();