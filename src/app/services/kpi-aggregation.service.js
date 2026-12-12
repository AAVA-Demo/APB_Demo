(function() {
'use strict';
angular.module('creditCardApp')
.service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionService', '$q', function(CreditCardDataFactory, TransactionService, $q) {
this.getKpiSummary = function() {
var deferred = $q.defer();
var kpiSummary = {
monthlySpend: 0,
totalCreditLimit: 0,
totalAvailableCredit: 0,
totalOutstanding: 0,
lastUpdated: new Date()
};
$q.all([
CreditCardDataFactory.getAllCards(),
TransactionService.getMonthlyTransactions()
])
.then(function(results) {
var cards = results[0];
var monthlySpend = results[1];
kpiSummary.monthlySpend = monthlySpend;
if (cards && cards.length > 0) {
cards.forEach(function(card) {
kpiSummary.totalCreditLimit += card.creditLimit || 0;
kpiSummary.totalAvailableCredit += card.availableCredit || 0;
kpiSummary.totalOutstanding += card.outstandingAmount || 0;
});
}
deferred.resolve(kpiSummary);
})
.catch(function(error) {
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();