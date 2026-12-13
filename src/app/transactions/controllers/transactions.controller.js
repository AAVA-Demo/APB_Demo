(function() {
'use strict';
angular.module('app.transactions').controller('TransactionsController', ['$scope', '$timeout', 'TransactionService', 'SearchFilterFactory', 'CreditCardService', function($scope, $timeout, TransactionService, SearchFilterFactory, CreditCardService) {
const vm = this;
vm.transactions = [];
vm.cards = [];
vm.totalCount = 0;
vm.currentPage = 1;
vm.pageSize = 20;
vm.loading = true;
vm.error = null;
vm.filters = {cardId: '', category: '', startDate: '', endDate: '', searchText: '', minAmount: '', maxAmount: ''};
let searchTimeout;
const loadTransactions = function() {
vm.loading = true;
vm.error = null;
const queryParams = SearchFilterFactory.buildQueryParams(vm.filters);
TransactionService.getTransactions(vm.currentPage, vm.pageSize, queryParams).then(data => {
vm.transactions = data.transactions || [];
vm.totalCount = data.totalCount || 0;
vm.loading = false;
}).catch(err => {
vm.error = 'Failed to load transactions. Please try again.';
vm.loading = false;
});
};
CreditCardService.getCards().then(cards => {
vm.cards = cards;
}).catch(err => {
console.error('Failed to load cards:', err);
});
vm.applyFilters = function() {
if (searchTimeout) $timeout.cancel(searchTimeout);
searchTimeout = $timeout(() => {
vm.currentPage = 1;
loadTransactions();
}, 300);
};
vm.pageChanged = function() {
loadTransactions();
};
vm.viewDetails = function(transactionId) {
window.location.href = `#!/transactions/${transactionId}`;
};
loadTransactions();
}]);
})();