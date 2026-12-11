(function() {
'use strict';
angular.module('creditCardApp')
.service('FinancialCalculationService', [function() {
this.calculateKPIs = function(cards, transactions) {
const kpis = {
monthlySpend: 0,
totalCreditLimit: 0,
totalAvailableCredit: 0,
totalOutstanding: 0
};
if (!cards || !cards.length) return kpis;
cards.forEach(function(card) {
kpis.totalCreditLimit += card.creditLimit || 0;
kpis.totalAvailableCredit += card.availableCredit || 0;
kpis.totalOutstanding += card.outstandingAmount || 0;
});
if (transactions && transactions.length) {
const currentMonth = new Date().getMonth();
const currentYear = new Date().getFullYear();
kpis.monthlySpend = transactions
.filter(function(t) {
const tDate = new Date(t.date);
return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
})
.reduce(function(sum, t) {
return sum + (t.amount || 0);
}, 0);
}
return kpis;
};
this.calculateAvailableCredit = function(creditLimit, outstandingAmount) {
return (creditLimit || 0) - (outstandingAmount || 0);
};
}]);
})();