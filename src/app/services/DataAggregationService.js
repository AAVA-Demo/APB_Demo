(function() {
'use strict';
angular.module('creditCardApp').service('DataAggregationService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
var self = this;
self.getAggregatedKPIs = function(userId) {
var deferred = $q.defer();
CreditCardDataFactory.getKPIs({userId: userId}).$promise.then(function(response) {
var kpis = {
userId: userId,
monthlySpend: 0,
totalCreditLimit: 0,
availableCredit: 0,
outstandingAmount: 0,
lastUpdated: new Date()
};
if (response && response.cards) {
response.cards.forEach(function(card) {
kpis.totalCreditLimit += card.creditLimit || 0;
kpis.availableCredit += card.availableCredit || 0;
kpis.outstandingAmount += card.currentBalance || 0;
});
kpis.monthlySpend = response.monthlySpend || 0;
}
deferred.resolve(kpis);
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();