angular.module('creditCardApp').service('spendAnalysisService', ['$q', function($q) {
this.enrichWithMetrics = function(cards) {
return cards.map(function(card) {
card.utilizationPercentage = card.creditLimit > 0 ? ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2) : 0;
card.lastTransactionDate = card.lastUpdated;
return card;
});
};
this.getCardComparison = function(cards) {
const sorted = cards.sort((a, b) => b.monthlySpend - a.monthlySpend);
return sorted.map(function(card, index) {
return {cardId: card.cardId, cardType: card.cardType, monthlySpend: card.monthlySpend, utilizationPercentage: card.utilizationPercentage, rank: index + 1};
});
};
}]);