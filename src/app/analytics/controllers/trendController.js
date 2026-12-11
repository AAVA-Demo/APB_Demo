(function() {
'use strict';
angular.module('creditCardApp').controller('TrendController', ['$scope', '$q', 'analyticsService', 'cardMetadataService', function($scope, $q, analyticsService, cardMetadataService) {
const vm = this;
vm.monthlyTrends = [];
vm.cardSummaries = [];
vm.cardMetadata = [];
vm.loading = true;
vm.timeRange = 12;
vm.loadTrends = function() {
vm.loading = true;
$q.all([
analyticsService.getMonthlyTrends(vm.timeRange),
cardMetadataService.getCardMetadata()
]).then(function(results) {
vm.monthlyTrends = results[0];
vm.cardMetadata = results[1];
vm.calculateCardSummaries();
vm.loading = false;
}).catch(function(error) {
console.error('Error loading trends:', error);
vm.loading = false;
});
};
vm.calculateCardSummaries = function() {
const cardMap = {};
vm.monthlyTrends.forEach(function(month) {
month.cardBreakdown.forEach(function(card) {
if (!cardMap[card.cardId]) {
cardMap[card.cardId] = {
cardId: card.cardId,
cardName: card.cardName,
totalSpend: 0,
transactionCount: 0
};
}
cardMap[card.cardId].totalSpend += card.amount;
cardMap[card.cardId].transactionCount += card.transactionCount || 0;
});
});
const total = Object.values(cardMap).reduce(function(sum, card) { return sum + card.totalSpend; }, 0);
vm.cardSummaries = Object.values(cardMap).map(function(card) {
const metadata = vm.cardMetadata.find(function(m) { return m.cardId === card.cardId; }) || {};
card.cardType = metadata.cardType || 'Unknown';
card.rewardsProgram = metadata.rewardsProgram || 'N/A';
card.percentageOfTotal = total > 0 ? (card.totalSpend / total * 100).toFixed(1) : 0;
return card;
});
};
vm.changeTimeRange = function(months) {
vm.timeRange = months;
vm.loadTrends();
};
vm.loadTrends();
}]);
})();