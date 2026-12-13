(function() {
  'use strict';
  angular.module('creditCardApp').service('DashboardService', ['CreditCardDataFactory', 'AuthFactory', '$q', function(CreditCardDataFactory, AuthFactory, $q) {
    var self = this;
    this.getKPIData = function() {
      return AuthFactory.isAuthenticated().then(function(isAuth) {
        if (!isAuth) {
          return $q.reject('Not authenticated');
        }
        return CreditCardDataFactory.fetchAllCards().then(function(cards) {
          var kpi = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cards: cards,
            lastUpdated: new Date()
          };
          cards.forEach(function(card) {
            kpi.totalMonthlySpend += card.monthlySpend || 0;
            kpi.totalCreditLimit += card.totalCreditLimit || 0;
            kpi.totalAvailableCredit += card.availableCredit || 0;
            kpi.totalOutstanding += card.outstandingAmount || 0;
          });
          return kpi;
        });
      });
    };
  }]);
})();