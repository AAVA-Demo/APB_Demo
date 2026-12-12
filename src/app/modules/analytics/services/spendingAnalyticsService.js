(function() {
'use strict';
angular.module('analyticsModule').service('SpendingAnalyticsService', ['CATEGORY_CONSTANTS', function(CATEGORY_CONSTANTS) {
var self = this;
self.aggregateSpendingData = function(transactions) {
if (!transactions || transactions.length === 0) {
return {monthlyTrends: [], categoryBreakdown: [], cardWiseSpend: [], dateRange: {}};
}
var monthlyMap = {};
transactions.forEach(function(txn) {
var date = new Date(txn.date);
var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
if (!monthlyMap[monthKey]) {
monthlyMap[monthKey] = 0;
}
monthlyMap[monthKey] += txn.amount;
});
var monthlyTrends = Object.keys(monthlyMap).sort().map(function(key) {
return {month: key, totalSpend: monthlyMap[key]};
});
var categoryMap = {};
CATEGORY_CONSTANTS.forEach(function(cat) {
categoryMap[cat] = 0;
});
transactions.forEach(function(txn) {
if (categoryMap.hasOwnProperty(txn.category)) {
categoryMap[txn.category] += txn.amount;
}
});
var totalSpend = Object.values(categoryMap).reduce(function(sum, val) { return sum + val; }, 0);
var categoryBreakdown = Object.keys(categoryMap).map(function(cat) {
return {category: cat, amount: categoryMap[cat], percentage: totalSpend > 0 ? ((categoryMap[cat] / totalSpend) * 100).toFixed(2) : 0};
});
var cardMap = {};
transactions.forEach(function(txn) {
if (!cardMap[txn.cardId]) {
cardMap[txn.cardId] = {cardId: txn.cardId, cardName: txn.cardName, totalSpend: 0};
}
cardMap[txn.cardId].totalSpend += txn.amount;
});
var cardWiseSpend = Object.values(cardMap);
var dates = transactions.map(function(t) { return new Date(t.date); });
var dateRange = {startDate: new Date(Math.min.apply(null, dates)), endDate: new Date(Math.max.apply(null, dates))};
return {monthlyTrends: monthlyTrends, categoryBreakdown: categoryBreakdown, cardWiseSpend: cardWiseSpend, dateRange: dateRange};
};
}]);
})();