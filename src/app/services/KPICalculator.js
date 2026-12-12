angular.module('creditCardApp').factory('KPICalculator', [function() {
return {
calculate: function(cards, transactions) {
const currentMonth = new Date().getMonth();
const currentYear = new Date().getFullYear();
const monthlySpend = transactions.filter(function(txn) {
const txnDate = new Date(txn.transactionDate);
return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
}).reduce(function(sum, txn) {
return sum + txn.amount;
}, 0);
const totalCreditLimit = cards.reduce(function(sum, card) {
return sum + card.creditLimit;
}, 0);
const totalAvailableCredit = cards.reduce(function(sum, card) {
return sum + card.availableCredit;
}, 0);
const totalOutstandingAmount = cards.reduce(function(sum, card) {
return sum + card.outstandingAmount;
}, 0);
return {
monthlySpend: monthlySpend,
totalCreditLimit: totalCreditLimit,
totalAvailableCredit: totalAvailableCredit,
totalOutstandingAmount: totalOutstandingAmount
};
}
};
}]);