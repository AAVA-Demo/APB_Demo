(function() {
'use strict';
angular.module('creditCardApp').service('dataAggregationService', DataAggregationService);
DataAggregationService.$inject = ['creditCardDataService', '$q'];
function DataAggregationService(creditCardDataService, $q) {
var vm = this;
vm.aggregateCardData = aggregateCardData;
function aggregateCardData(userId) {
return creditCardDataService.fetchAllCards(userId).then(function(cards) {
var aggregated = {
totalCreditLimit: 0,
totalCurrentBalance: 0,
totalAvailableCredit: 0,
totalMonthlySpend: 0,
cardCount: cards.length
};
cards.forEach(function(card) {
aggregated.totalCreditLimit += card.creditLimit || 0;
aggregated.totalCurrentBalance += card.currentBalance || 0;
aggregated.totalAvailableCredit += card.availableCredit || 0;
aggregated.totalMonthlySpend += card.monthlySpend || 0;
});
return aggregated;
}).catch(function(error) {
console.error('Error aggregating card data:', error);
return $q.reject(error);
});
}
}
})();