(function() {
'use strict';
angular.module('dashboardModule').service('KPIAggregatorService', [function() {
var self = this;
self.aggregateKPIs = function(cards, transactions) {
var totalCreditLimit = 0;
var availableCredit = 0;
var outstandingAmount = 0;
var cardCount = cards.length;
angular.forEach(cards, function(card) {
totalCreditLimit += card.creditLimit;
availableCredit += card.availableCredit;
outstandingAmount += card.outstandingBalance;
});
var monthlySpend = 0;
angular.forEach(transactions, function(txn) {
monthlySpend += txn.amount;
});
return {
monthlySpend: monthlySpend,
totalCreditLimit: totalCreditLimit,
availableCredit: availableCredit,
outstandingAmount: outstandingAmount,
cardCount: cardCount,
lastUpdated: new Date().toISOString()
};
};
}]);
})();