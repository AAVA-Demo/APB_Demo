(function() {
'use strict';
angular.module('dashboardModule')
.service('DashboardAggregationService', ['CreditCardDataFactory', 'TransactionProcessingFactory', '$q', '$cacheFactory', function(CreditCardDataFactory, TransactionProcessingFactory, $q, $cacheFactory) {
var cache = $cacheFactory('dashboardCache');
var CACHE_KEY = 'kpiData';
var CACHE_TTL = 300000;
this.getKPIs = function() {
var cachedData = cache.get(CACHE_KEY);
if (cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
return $q.resolve(cachedData.data);
}
var promises = {
cards: CreditCardDataFactory.query().$promise,
transactions: TransactionProcessingFactory.query().$promise
};
return $q.all(promises).then(function(results) {
var cards = results.cards;
var transactions = results.transactions;
var totalCreditLimit = 0;
var totalOutstanding = 0;
var monthlySpend = 0;
cards.forEach(function(card) {
totalCreditLimit += card.creditLimit || 0;
totalOutstanding += card.outstandingBalance || 0;
});
transactions.forEach(function(txn) {
var txnDate = new Date(txn.date);
var now = new Date();
if (txnDate.getMonth() === now.getMonth() && txnDate.getFullYear() === now.getFullYear()) {
monthlySpend += txn.amount || 0;
}
});
var kpiData = {
monthlySpend: monthlySpend,
totalCreditLimit: totalCreditLimit,
availableCredit: totalCreditLimit - totalOutstanding,
outstandingAmount: totalOutstanding,
cardCount: cards.length,
lastUpdated: new Date()
};
cache.put(CACHE_KEY, { data: kpiData, timestamp: Date.now() });
return kpiData;
});
};
}]);
})();