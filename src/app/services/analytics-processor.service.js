(function() {
'use strict';
angular.module('creditCardApp').service('AnalyticsProcessorService', ['SPENDING_CATEGORIES', function(SPENDING_CATEGORIES) {
var self = this;
self.processMonthlyTrends = function(transactions) {
if (!transactions || !transactions.length) return [];
var monthlyMap = {};
transactions.forEach(function(txn) {
var date = new Date(txn.transactionDate);
var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
if (!monthlyMap[monthKey]) {
monthlyMap[monthKey] = {month: monthKey, totalSpend: 0, transactionCount: 0};
}
monthlyMap[monthKey].totalSpend += txn.amount;
monthlyMap[monthKey].transactionCount++;
});
var monthlyData = Object.keys(monthlyMap).sort().map(function(key) {
return monthlyMap[key];
});
return monthlyData.slice(-12);
};
self.processCategoryBreakdown = function(transactions) {
if (!transactions || !transactions.length) return [];
var categoryMap = {};
var grandTotal = 0;
transactions.forEach(function(txn) {
var cat = txn.category || 'Miscellaneous';
if (!categoryMap[cat]) {
categoryMap[cat] = {category: cat, totalSpend: 0};
}
categoryMap[cat].totalSpend += txn.amount;
grandTotal += txn.amount;
});
var categoryData = Object.keys(categoryMap).map(function(key) {
var data = categoryMap[key];
data.percentage = grandTotal > 0 ? (data.totalSpend / grandTotal) * 100 : 0;
return data;
});
return categoryData.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
};
self.processCardWiseSpend = function(transactions, cards) {
if (!transactions || !transactions.length) return [];
var cardMap = {};
transactions.forEach(function(txn) {
if (!cardMap[txn.cardId]) {
cardMap[txn.cardId] = {cardId: txn.cardId, cardName: txn.cardId, totalSpend: 0};
}
cardMap[txn.cardId].totalSpend += txn.amount;
});
if (cards && cards.length) {
cards.forEach(function(card) {
if (cardMap[card.cardId]) {
cardMap[card.cardId].cardName = card.cardType + ' ' + card.cardNumber.slice(-4);
}
});
}
var cardData = Object.keys(cardMap).map(function(key) {
return cardMap[key];
});
return cardData.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
};
}]);
})();