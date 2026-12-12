(function() {
'use strict';
angular.module('creditCardApp.transactions').controller('TransactionController', ['TransactionService', '$scope', '$filter', TransactionController]);
function TransactionController(TransactionService, $scope, $filter) {
var vm = this;
vm.transactions = [];
vm.filteredTransactions = [];
vm.loading = true;
vm.error = null;
vm.filterCriteria = {
searchTerm: '',
cardId: '',
startDate: null,
endDate: null,
minAmount: null,
maxAmount: null
};
vm.sortField = 'date';
vm.sortReverse = true;
vm.currentPage = 1;
vm.itemsPerPage = 10;
vm.init = function() {
vm.loadTransactions();
};
vm.loadTransactions = function() {
vm.loading = true;
vm.error = null;
TransactionService.getTransactions().then(function(data) {
vm.transactions = data;
vm.applyFilters();
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load transactions. Please try again.';
vm.loading = false;
});
};
vm.applyFilters = function() {
vm.filteredTransactions = $filter('transactionFilter')(vm.transactions, vm.filterCriteria);
vm.filteredTransactions = $filter('orderBy')(vm.filteredTransactions, vm.sortField, vm.sortReverse);
vm.currentPage = 1;
};
vm.clearFilters = function() {
vm.filterCriteria = {
searchTerm: '',
cardId: '',
startDate: null,
endDate: null,
minAmount: null,
maxAmount: null
};
vm.applyFilters();
};
vm.sortBy = function(field) {
if (vm.sortField === field) {
vm.sortReverse = !vm.sortReverse;
} else {
vm.sortField = field;
vm.sortReverse = false;
}
vm.applyFilters();
};
vm.getCardOptions = function() {
var cards = {};
vm.transactions.forEach(function(txn) {
cards[txn.cardId] = txn.cardName;
});
return Object.keys(cards).map(function(id) {
return {id: id, name: cards[id]};
});
};
vm.getPaginatedTransactions = function() {
var start = (vm.currentPage - 1) * vm.itemsPerPage;
var end = start + vm.itemsPerPage;
return vm.filteredTransactions.slice(start, end);
};
vm.getTotalPages = function() {
return Math.ceil(vm.filteredTransactions.length / vm.itemsPerPage);
};
vm.nextPage = function() {
if (vm.currentPage < vm.getTotalPages()) {
vm.currentPage++;
}
};
vm.prevPage = function() {
if (vm.currentPage > 1) {
vm.currentPage--;
}
};
vm.init();
}
})();