angular.module('creditCardApp').service('kpiAggregationService', ['creditCardDataFactory', '$q', function(creditCardDataFactory, $q) {
var self = this;
self.getKPIData = function() {
var deferred = $q.defer();
creditCardDataFactory.fetchCardData().then(function(cards) {
var kpiData = {
userId: 'user-001',
monthlySpend: 0,
totalCreditLimit: 0,
availableCredit: 0,
outstandingAmount: 0,
lastUpdated: new Date(),
cards: cards
};
angular.forEach(cards, function(card) {
kpiData.totalCreditLimit += card.creditLimit;
kpiData.availableCredit += card.availableCredit;
kpiData.outstandingAmount += card.currentBalance;
kpiData.monthlySpend += card.monthlySpend || 0;
});
deferred.resolve(kpiData);
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
}]);