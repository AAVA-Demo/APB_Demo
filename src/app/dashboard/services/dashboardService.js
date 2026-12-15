(function() {
'use strict';
angular.module('dashboardModule').service('DashboardService', ['CreditCardFactory', 'TransactionFactory', 'KPIAggregatorService', '$q', function(CreditCardFactory, TransactionFactory, KPIAggregatorService, $q) {
var self = this;
self.getDashboardKPIs = function(userId) {
var deferred = $q.defer();
$q.all([
CreditCardFactory.fetchAllCards(userId),
TransactionFactory.fetchMonthlyTransactions(userId)
]).then(function(results) {
var cards = results[0];
var transactions = results[1];
var kpis = KPIAggregatorService.aggregateKPIs(cards, transactions);
deferred.resolve(kpis);
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();