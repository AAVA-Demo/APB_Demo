(function() {
'use strict';
angular.module('creditCardApp.analytics').service('CategorizationService', [CategorizationService]);
function CategorizationService() {
var categoryMap = {
'starbucks': 'Food & Dining',
'restaurant': 'Food & Dining',
'shell': 'Fuel',
'chevron': 'Fuel',
'amazon': 'Shopping',
'walmart': 'Shopping',
'target': 'Shopping',
'best buy': 'Shopping',
'delta': 'Travel',
'uber': 'Travel',
'netflix': 'Entertainment',
'spotify': 'Entertainment',
'electric': 'Utilities',
'cvs': 'Healthcare',
'coursera': 'Education'
};
this.categorizeTransaction = function(transaction) {
if (transaction.category) {
return transaction.category;
}
var merchant = (transaction.merchant || '').toLowerCase();
for (var key in categoryMap) {
if (merchant.indexOf(key) !== -1) {
return categoryMap[key];
}
}
return 'Miscellaneous';
};
this.categorizeTransactions = function(transactions) {
return transactions.map(function(txn) {
var categorized = angular.copy(txn);
categorized.category = this.categorizeTransaction(txn);
return categorized;
}.bind(this));
};
}
})();