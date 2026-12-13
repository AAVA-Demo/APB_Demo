(function() {
'use strict';
angular.module('creditCardApp').factory('KpiCalculationService', ['CreditCardService', 'TransactionService', '$q', KpiCalculationService]);
function KpiCalculationService(CreditCardService, TransactionService, $q) {
return {calculateKPIs: calculateKPIs};
function calculateKPIs() {
var now = new Date();
var monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
var monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
return $q.all({cards: CreditCardService.getAllCards(), transactions: TransactionService.getTransactionsByDateRange(monthStart, monthEnd)}).then(function(data) {
var cards = data.cards;
var transactions = data.transactions;
var totalCreditLimit = cards.reduce(function(sum, c) { return sum + c.creditLimit; }, 0);
var totalAvailableCredit = cards.reduce(function(sum, c) { return sum + c.availableCredit; }, 0);
var totalOutstanding = cards.reduce(function(sum, c) { return sum + c.outstandingAmount; }, 0);
var monthlySpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
return {monthlySpend: monthlySpend, totalCreditLimit: totalCreditLimit, totalAvailableCredit: totalAvailableCredit, totalOutstanding: totalOutstanding, lastUpdated: new Date()};
});
}
}
})();