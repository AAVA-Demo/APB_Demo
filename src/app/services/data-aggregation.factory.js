(function() {
'use strict';
angular.module('creditCardApp').factory('DataAggregationFactory', [function() {
return {
calculateKPIs: function(cards) {
if (!cards || cards.length === 0) {
return {
totalMonthlySpend: 0,
totalCreditLimit: 0,
totalAvailableCredit: 0,
totalOutstandingAmount: 0,
utilizationPercentage: 0,
cardCount: 0
};
}
var totalMonthlySpend = cards.reduce(function(sum, card) { return sum + (card.monthlySpend || 0); }, 0);
var totalCreditLimit = cards.reduce(function(sum, card) { return sum + (card.creditLimit || 0); }, 0);
var totalAvailableCredit = cards.reduce(function(sum, card) { return sum + (card.availableCredit || 0); }, 0);
var totalOutstandingAmount = cards.reduce(function(sum, card) { return sum + (card.outstandingAmount || 0); }, 0);
var utilizationPercentage = totalCreditLimit > 0 ? ((totalCreditLimit - totalAvailableCredit) / totalCreditLimit * 100).toFixed(2) : 0;
return {
totalMonthlySpend: totalMonthlySpend,
totalCreditLimit: totalCreditLimit,
totalAvailableCredit: totalAvailableCredit,
totalOutstandingAmount: totalOutstandingAmount,
utilizationPercentage: parseFloat(utilizationPercentage),
cardCount: cards.length
};
}
};
}]);
})();