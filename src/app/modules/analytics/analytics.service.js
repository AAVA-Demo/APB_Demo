(function() {
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService', ['TransactionAPI', '$q', function(TransactionAPI, $q) {
const aggregateMonthlyTrends = (transactions) => {
const monthMap = {};
transactions.forEach(txn => {
const monthKey = new Date(txn.transactionDate).toISOString().substring(0, 7);
if (!monthMap[monthKey]) {
monthMap[monthKey] = 0;
}
monthMap[monthKey] += txn.amount;
});
return Object.keys(monthMap).sort().map(month => ({
month: month,
totalSpend: monthMap[month]
}));
};
const aggregateCardWiseSpending = (transactions) => {
const cardMap = {};
transactions.forEach(txn => {
if (!cardMap[txn.cardId]) {
cardMap[txn.cardId] = {cardId: txn.cardId, cardNumber: txn.cardNumber, totalSpend: 0};
}
cardMap[txn.cardId].totalSpend += txn.amount;
});
return Object.values(cardMap);
};
const aggregateCategoryWiseSpending = (transactions) => {
const categoryMap = {};
const total = transactions.reduce((sum, txn) => sum + txn.amount, 0);
transactions.forEach(txn => {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = 0;
}
categoryMap[txn.category] += txn.amount;
});
return Object.keys(categoryMap).map(category => ({
category: category,
totalSpend: categoryMap[category],
percentage: total > 0 ? (categoryMap[category] / total * 100).toFixed(2) : 0
}));
};
this.getSpendingAnalytics = function(dateRange, cardIds) {
const filters = {};
if (dateRange) {
filters.startDate = dateRange.startDate;
filters.endDate = dateRange.endDate;
}
if (cardIds && cardIds.length > 0) {
filters.cardIds = cardIds;
}
return TransactionAPI.fetchTransactions(filters).then(transactions => ({
monthlyTrends: aggregateMonthlyTrends(transactions),
cardWiseSpending: aggregateCardWiseSpending(transactions),
categoryWiseSpending: aggregateCategoryWiseSpending(transactions)
}));
};
}]);
})();