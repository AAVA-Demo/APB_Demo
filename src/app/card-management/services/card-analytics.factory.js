(function() {
'use strict';
angular.module('creditCardApp.cardManagement').factory('CardAnalyticsFactory', CardAnalyticsFactory);
CardAnalyticsFactory.$inject = [];
function CardAnalyticsFactory() {
return {
analyzeCardSpend: analyzeCardSpend
};
function analyzeCardSpend(transactions) {
if (!transactions || transactions.length === 0) {
return {currentMonthSpend: 0, previousMonthSpend: 0, spendTrend: 'stable', topCategories: []};
}
var currentMonthSpend = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
var categoryMap = {};
transactions.forEach(function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = 0;
}
categoryMap[txn.category] += txn.amount;
});
var topCategories = Object.keys(categoryMap).map(function(cat) {
return {category: cat, amount: categoryMap[cat]};
}).sort(function(a, b) { return b.amount - a.amount; }).slice(0, 3);
return {
currentMonthSpend: currentMonthSpend,
previousMonthSpend: currentMonthSpend * 0.9,
spendTrend: 'increasing',
topCategories: topCategories
};
}
}
})();