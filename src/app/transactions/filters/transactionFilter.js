(function() {
'use strict';
angular.module('creditCardApp').filter('transactionFilter', function() {
return function(transactions, filters) {
if (!transactions) return [];
return transactions.filter(function(txn) {
if (filters.category && txn.category !== filters.category) return false;
if (filters.searchText) {
const search = filters.searchText.toLowerCase();
if (txn.merchant.toLowerCase().indexOf(search) === -1 && txn.description.toLowerCase().indexOf(search) === -1) {
return false;
}
}
if (filters.dateFrom && new Date(txn.date) < new Date(filters.dateFrom)) return false;
if (filters.dateTo && new Date(txn.date) > new Date(filters.dateTo)) return false;
return true;
});
};
});
})();