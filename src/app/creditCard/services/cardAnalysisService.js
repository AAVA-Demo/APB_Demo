(function() {
'use strict';
angular.module('creditCardModule').service('CardAnalysisService', ['CardDataFactory', '$filter', '$q', function(CardDataFactory, $filter, $q) {
var self = this;
self.analyzeCard = function(cardId) {
var deferred = $q.defer();
CardDataFactory.fetchTransactions(cardId).then(function(transactions) {
var monthlySpend = 0;
var categoryBreakdown = {};
angular.forEach(transactions, function(txn) {
monthlySpend += txn.amount;
if (!categoryBreakdown[txn.category]) {
categoryBreakdown[txn.category] = 0;
}
categoryBreakdown[txn.category] += txn.amount;
});
var categoryArray = [];
angular.forEach(categoryBreakdown, function(amount, category) {
categoryArray.push({category: category, amount: amount});
});
var analysis = {
cardId: cardId,
monthlySpend: monthlySpend,
categoryBreakdown: categoryArray,
utilizationPercentage: 0,
comparisonRank: 0
};
deferred.resolve(analysis);
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
self.compareCards = function(cards) {
var comparison = [];
angular.forEach(cards, function(card, index) {
var utilization = ((card.outstandingBalance / card.creditLimit) * 100).toFixed(2);
comparison.push({
cardId: card.cardId,
cardNumber: card.cardNumber,
cardType: card.cardType,
spendAmount: card.outstandingBalance,
utilizationPercentage: utilization,
rank: index + 1
});
});
comparison.sort(function(a, b) {
return b.spendAmount - a.spendAmount;
});
angular.forEach(comparison, function(item, index) {
item.rank = index + 1;
});
return comparison;
};
}]);
})();