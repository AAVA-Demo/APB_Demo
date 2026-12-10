(function() {
  'use strict';
  angular.module('dashboard')
    .service('DashboardService', ['CreditCardApiFactory', '$q', function(CreditCardApiFactory, $q) {
      this.getKPIs = function() {
        const deferred = $q.defer();
        CreditCardApiFactory.fetchAllCards().then(function(cards) {
          const kpis = {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date()
          };
          cards.forEach(function(card) {
            kpis.totalCreditLimit += card.creditLimit;
            kpis.availableCredit += card.availableCredit;
            kpis.outstandingAmount += card.currentBalance;
          });
          kpis.monthlySpend = cards.reduce(function(sum, card) {
            return sum + (card.currentBalance * 0.6);
          }, 0);
          deferred.resolve(kpis);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();