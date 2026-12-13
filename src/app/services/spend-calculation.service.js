(function() {
'use strict';
angular.module('creditCardApp').factory('SpendCalculationService', ['TransactionService', '$q', SpendCalculationService]);
function SpendCalculationService(TransactionService, $q) {
return {analyzeCardSpend: analyzeCardSpend, compareCardSpending: compareCardSpending};
function analyzeCardSpend(cardId) {
return TransactionService.getTransactionsByCard(cardId).then(function(txns) {
var now = new Date();
var monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
var yearStart = new Date(now.getFullYear(), 0, 1);
var monthlyTxns = txns.filter(function(t) { return new Date(t.date) >= monthStart; });
var yearlyTxns = txns.filter(function(t) { return new Date(t.date) >= yearStart; });
var monthlySpend = monthlyTxns.reduce(function(sum, t) { return sum + t.amount; }, 0);
var yearlySpend = yearlyTxns.reduce(function(sum, t) { return sum + t.amount; }, 0);
var transactionCount = txns.length;
var averageTransactionAmount = transactionCount > 0 ? (txns.reduce(function(sum, t) { return sum + t.amount; }, 0) / transactionCount) : 0;
return {cardId: cardId, monthlySpend: monthlySpend, yearlySpend: yearlySpend, transactionCount: transactionCount, averageTransactionAmount: averageTransactionAmount};
});
}
function compareCardSpending(cards) {
var promises = cards.map(function(card) {
return analyzeCardSpend(card.cardId).then(function(analysis) {
analysis.cardNumber = card.cardNumber;
return analysis;
});
});
return $q.all(promises);
}
}
})();