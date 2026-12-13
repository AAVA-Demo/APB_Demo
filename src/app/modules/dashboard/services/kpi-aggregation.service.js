(function() {
'use strict';
angular.module('creditCardApp.dashboard').service('KPIAggregationService', ['$q', 'CreditCardDataFactory', 'TransactionDataFactory', function($q, CreditCardDataFactory, TransactionDataFactory) {
const service = this;
service.getKPIs = function() {
const promises = {
cardBalances: CreditCardDataFactory.getAllCardBalances(),
transactionSummary: TransactionDataFactory.getTransactionSummary()
};
return $q.all(promises).then(function(results) {
const cardBalances = results.cardBalances;
const txnSummary = results.transactionSummary;
const totalCreditLimit = cardBalances.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
const availableCredit = cardBalances.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
return {
monthlySpend: txnSummary.currentMonthSpend || 0,
totalCreditLimit: totalCreditLimit,
availableCredit: availableCredit,
outstandingAmount: txnSummary.totalOutstanding || 0,
lastUpdated: new Date()
};
});
};
}]);
})();