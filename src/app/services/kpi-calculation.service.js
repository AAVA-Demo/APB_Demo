angular.module('creditCardApp').service('kpiCalculationService', [function() {
this.calculateKPIs = function(cardArray) {
if (!cardArray || cardArray.length === 0) {
return {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstanding: 0, cardCount: 0, lastRefreshed: new Date()};
}
const totalMonthlySpend = cardArray.reduce((sum, card) => sum + (card.monthlySpend || 0), 0);
const totalCreditLimit = cardArray.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
const totalAvailableCredit = cardArray.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
const totalOutstanding = cardArray.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0);
return {totalMonthlySpend, totalCreditLimit, totalAvailableCredit, totalOutstanding, cardCount: cardArray.length, lastRefreshed: new Date()};
};
}]);