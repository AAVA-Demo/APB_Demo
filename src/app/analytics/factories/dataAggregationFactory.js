(function() {
'use strict';
angular.module('analytics').factory('dataAggregationFactory', function() {
return {
aggregateByCategory: function(transactions) {
var categoryMap = {};
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
categories.forEach(function(cat) {
categoryMap[cat] = { category: cat, amount: 0, percentage: 0, transactionCount: 0 };
});
var total = 0;
transactions.forEach(function(txn) {
var cat = txn.category || 'Miscellaneous';
if (categoryMap[cat]) {
categoryMap[cat].amount += txn.amount || 0;
categoryMap[cat].transactionCount++;
total += txn.amount || 0;
}
});
var result = [];
for (var cat in categoryMap) {
if (categoryMap[cat].amount > 0) {
categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].amount / total * 100) : 0;
}
result.push(categoryMap[cat]);
}
return result;
},
aggregateMonthlyTrends: function(transactions) {
var monthMap = {};
transactions.forEach(function(txn) {
var date = new Date(txn.transactionDate || txn.date);
var monthKey = date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2);
if (!monthMap[monthKey]) {
monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
}
monthMap[monthKey].totalSpend += txn.amount || 0;
var cat = txn.category || 'Miscellaneous';
if (!monthMap[monthKey].categoryBreakdown[cat]) {
monthMap[monthKey].categoryBreakdown[cat] = 0;
}
monthMap[monthKey].categoryBreakdown[cat] += txn.amount || 0;
});
var result = [];
for (var month in monthMap) {
result.push(monthMap[month]);
}
result.sort(function(a, b) {
return a.month.localeCompare(b.month);
});
return result;
},
aggregateByCard: function(transactions) {
var cardMap = {};
transactions.forEach(function(txn) {
var cardId = txn.cardId;
if (!cardMap[cardId]) {
cardMap[cardId] = { cardId: cardId, cardName: txn.cardName || 'Unknown', totalSpend: 0, categoryBreakdown: {} };
}
cardMap[cardId].totalSpend += txn.amount || 0;
var cat = txn.category || 'Miscellaneous';
if (!cardMap[cardId].categoryBreakdown[cat]) {
cardMap[cardId].categoryBreakdown[cat] = 0;
}
cardMap[cardId].categoryBreakdown[cat] += txn.amount || 0;
});
var result = [];
for (var cardId in cardMap) {
result.push(cardMap[cardId]);
}
return result;
}
};
});
})();