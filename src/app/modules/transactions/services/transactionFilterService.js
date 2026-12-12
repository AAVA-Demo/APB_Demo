(function() {
'use strict';
angular.module('transactionModule').service('TransactionFilterService', [function() {
var self = this;
self.applyFilters = function(transactions, filterCriteria) {
if (!transactions || transactions.length === 0) return [];
return transactions.filter(function(txn) {
if (filterCriteria.cardIds && filterCriteria.cardIds.length > 0) {
if (filterCriteria.cardIds.indexOf(txn.cardId) === -1) return false;
}
if (filterCriteria.dateRange) {
var txnDate = new Date(txn.date);
if (filterCriteria.dateRange.startDate && txnDate < new Date(filterCriteria.dateRange.startDate)) return false;
if (filterCriteria.dateRange.endDate && txnDate > new Date(filterCriteria.dateRange.endDate)) return false;
}
if (filterCriteria.amountRange) {
if (filterCriteria.amountRange.min && txn.amount < filterCriteria.amountRange.min) return false;
if (filterCriteria.amountRange.max && txn.amount > filterCriteria.amountRange.max) return false;
}
if (filterCriteria.categories && filterCriteria.categories.length > 0) {
if (filterCriteria.categories.indexOf(txn.category) === -1) return false;
}
if (filterCriteria.searchText) {
var searchLower = filterCriteria.searchText.toLowerCase();
var matchFound = txn.description.toLowerCase().indexOf(searchLower) !== -1 || txn.merchantName.toLowerCase().indexOf(searchLower) !== -1 || txn.transactionId.toLowerCase().indexOf(searchLower) !== -1;
if (!matchFound) return false;
}
if (filterCriteria.status && txn.status !== filterCriteria.status) return false;
return true;
});
};
}]);
})();