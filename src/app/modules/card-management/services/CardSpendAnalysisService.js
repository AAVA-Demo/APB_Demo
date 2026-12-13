(function() {
'use strict';
angular.module('creditCardApp')
.service('CardSpendAnalysisService', [function() {
var self = this;
self.calculateMetrics = function(cards) {
var metrics = [];
angular.forEach(cards, function(card) {
var utilizationRate = card.creditLimit > 0 ? (card.currentBalance / card.creditLimit) * 100 : 0;
metrics.push({
cardId: card.cardId,
totalSpend: card.monthlySpend || 0,
monthlySpend: card.monthlySpend || 0,
utilizationRate: utilizationRate,
transactionCount: card.transactionCount || 0,
topCategory: card.topCategory || 'N/A'
});
});
return metrics;
};
}]);
})();