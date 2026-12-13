(function() {
'use strict';
angular.module('creditCardApp').factory('CategorizationService', ['TransactionService', 'CATEGORY_CONFIG', '$q', CategorizationService]);
function CategorizationService(TransactionService, CATEGORY_CONFIG, $q) {
return {categorizeTransactions: categorizeTransactions, getCategoryBreakdown: getCategoryBreakdown};
function categorizeTransactions(transactions) {
return transactions.map(function(txn) {
if (!txn.category || CATEGORY_CONFIG.categories.indexOf(txn.category) === -1) {
txn.category = 'Miscellaneous';
}
return txn;
});
}
function getCategoryBreakdown(transactions) {
var categorized = categorizeTransactions(transactions);
var breakdown = {};
CATEGORY_CONFIG.categories.forEach(function(cat) {
breakdown[cat] = {categoryName: cat, totalSpend: 0, transactionCount: 0, percentage: 0};
});
categorized.forEach(function(txn) {
if (breakdown[txn.category]) {
breakdown[txn.category].totalSpend += txn.amount;
breakdown[txn.category].transactionCount += 1;
}
});
var totalSpend = Object.keys(breakdown).reduce(function(sum, key) { return sum + breakdown[key].totalSpend; }, 0);
Object.keys(breakdown).forEach(function(key) {
breakdown[key].percentage = totalSpend > 0 ? (breakdown[key].totalSpend / totalSpend * 100).toFixed(2) : 0;
});
return Object.keys(breakdown).map(function(key) { return breakdown[key]; });
}
}
})();