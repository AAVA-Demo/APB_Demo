(function() {
'use strict';
angular.module('creditCardApp.transactions').filter('transactionFilter', function() {
return function(transactions, filterCriteria) {
if (!transactions || !filterCriteria) {
return transactions;
}
var filtered = transactions;
if (filterCriteria.searchTerm) {
var term = filterCriteria.searchTerm.toLowerCase();
filtered = filtered.filter(function(txn) {
return (txn.merchant && txn.merchant.toLowerCase().indexOf(term) !== -1) ||
(txn.description && txn.description.toLowerCase().indexOf(term) !== -1) ||
(txn.transactionId && txn.transactionId.toLowerCase().indexOf(term) !== -1);
});
}
if (filterCriteria.cardId) {
filtered = filtered.filter(function(txn) {
return txn.cardId === filterCriteria.cardId;
});
}
if (filterCriteria.startDate) {
filtered = filtered.filter(function(txn) {
return new Date(txn.date) >= new Date(filterCriteria.startDate);
});
}
if (filterCriteria.endDate) {
filtered = filtered.filter(function(txn) {
return new Date(txn.date) <= new Date(filterCriteria.endDate);
});
}
if (filterCriteria.minAmount !== null && filterCriteria.minAmount !== undefined) {
filtered = filtered.filter(function(txn) {
return txn.amount >= filterCriteria.minAmount;
});
}
if (filterCriteria.maxAmount !== null && filterCriteria.maxAmount !== undefined) {
filtered = filtered.filter(function(txn) {
return txn.amount <= filterCriteria.maxAmount;
});
}
return filtered;
};
});
})();