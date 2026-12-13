(function() {
'use strict';
angular.module('creditCardApp.dashboard').factory('KpiCalculatorFactory', KpiCalculatorFactory);
KpiCalculatorFactory.$inject = [];
function KpiCalculatorFactory() {
return {
calculateAggregatedKpis: calculateAggregatedKpis
};
function calculateAggregatedKpis(cards) {
if (!cards || cards.length === 0) {
return {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0};
}
var monthlySpend = cards.reduce(function(sum, card) { return sum + card.monthlySpend; }, 0);
var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
var availableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
var outstandingAmount = cards.reduce(function(sum, card) { return sum + card.currentBalance; }, 0);
return {monthlySpend: monthlySpend, totalCreditLimit: totalCreditLimit, availableCredit: availableCredit, outstandingAmount: outstandingAmount};
}
}
})();