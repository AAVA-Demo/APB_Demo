(function() {
  'use strict';
  angular.module('creditCardDashboard').service('KpiAggregationService', ['$q', 'CreditCardDataFactory', function($q, CreditCardDataFactory) {
    this.getConsolidatedKpis = function(userId) {
      var deferred = $q.defer();
      CreditCardDataFactory.getAllCards(userId).then(function(cards) {
        var kpis = cards.reduce(function(acc, card) {
          acc.monthlySpend += card.currentMonthSpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.availableCredit += card.availableCredit || 0;
          acc.outstandingAmount += card.outstandingAmount || 0;
          return acc;
        }, {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          numberOfCards: cards.length,
          lastUpdated: new Date().toISOString()
        });
        deferred.resolve(kpis);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();