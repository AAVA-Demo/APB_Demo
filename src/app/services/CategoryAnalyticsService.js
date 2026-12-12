angular.module('creditCardApp').service('CategoryAnalyticsService', ['TransactionService', 'CategorizationFactory', '$q', function(TransactionService, CategorizationFactory, $q) {
const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
this.getCategorySpending = function(startDate, endDate) {
const filterCriteria = {};
if (startDate) filterCriteria.startDate = startDate;
if (endDate) filterCriteria.endDate = endDate;
return TransactionService.getTransactions(null, 1, 10000, filterCriteria).then(function(result) {
const transactions = result.transactions;
const categoryMap = {};
CATEGORIES.forEach(function(cat) {
categoryMap[cat] = { category: cat, totalSpend: 0, transactionCount: 0, percentageOfTotal: 0 };
});
let grandTotal = 0;
transactions.forEach(function(txn) {
const category = txn.category || 'Miscellaneous';
if (categoryMap[category]) {
categoryMap[category].totalSpend += txn.amount;
categoryMap[category].transactionCount += 1;
grandTotal += txn.amount;
}
});
const categoryArray = [];
CATEGORIES.forEach(function(cat) {
if (grandTotal > 0) {
categoryMap[cat].percentageOfTotal = (categoryMap[cat].totalSpend / grandTotal) * 100;
}
categoryArray.push(categoryMap[cat]);
});
return categoryArray;
}).catch(function(error) {
console.error('Error fetching category spending:', error);
return $q.reject(error);
});
};
}]);