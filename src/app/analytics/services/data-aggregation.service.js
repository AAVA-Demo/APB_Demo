(function() {
'use strict';
angular.module('creditCardApp.analytics').service('DataAggregationService', ['TransactionAPI', 'CategorizationService', '$q', DataAggregationService]);
function DataAggregationService(TransactionAPI, CategorizationService, $q) {
this.getSpendAnalytics = function() {
return TransactionAPI.getTransactions().then(function(transactions) {
var categorized = CategorizationService.categorizeTransactions(transactions);
var monthlyTrends = {};
var cardWiseSpend = {};
var categoryWiseSpend = {};
var totalSpend = 0;
categorized.forEach(function(txn) {
var monthKey = new Date(txn.date).toISOString().substring(0, 7);
if (!monthlyTrends[monthKey]) {
monthlyTrends[monthKey] = 0;
}
monthlyTrends[monthKey] += txn.amount;
if (!cardWiseSpend[txn.cardId]) {
cardWiseSpend[txn.cardId] = {cardId: txn.cardId, cardName: txn.cardName, totalSpend: 0};
}
cardWiseSpend[txn.cardId].totalSpend += txn.amount;
if (!categoryWiseSpend[txn.category]) {
categoryWiseSpend[txn.category] = {category: txn.category, amount: 0};
}
categoryWiseSpend[txn.category].amount += txn.amount;
totalSpend += txn.amount;
});
var monthlyTrendsArray = Object.keys(monthlyTrends).sort().map(function(month) {
return {month: month, totalSpend: monthlyTrends[month]};
});
var cardWiseSpendArray = Object.values(cardWiseSpend);
var categoryWiseSpendArray = Object.values(categoryWiseSpend).map(function(cat) {
cat.percentage = totalSpend > 0 ? (cat.amount / totalSpend) * 100 : 0;
return cat;
});
return {
monthlyTrends: monthlyTrendsArray,
cardWiseSpend: cardWiseSpendArray,
categoryWiseSpend: categoryWiseSpendArray
};
}).catch(function(error) {
console.error('Error aggregating spend analytics:', error);
throw error;
});
};
}
})();