(function() {
  'use strict';
  angular.module('dashboardModule', [])
    .service('DashboardService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      var self = this;
      self.loadKPIs = function() {
        var deferred = $q.defer();
        CreditCardDataFactory.fetchAllCards().then(function(cards) {
          var kpis = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cards: cards
          };
          cards.forEach(function(card) {
            kpis.totalMonthlySpend += card.monthlySpend;
            kpis.totalCreditLimit += card.creditLimit;
            kpis.totalAvailableCredit += card.availableCredit;
            kpis.totalOutstanding += card.outstandingAmount;
          });
          deferred.resolve(kpis);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();