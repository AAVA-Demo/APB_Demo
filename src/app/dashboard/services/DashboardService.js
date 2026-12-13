(function() {
  'use strict';
  angular.module('dashboardModule').service('DashboardService', ['CreditCardDataFactory', 'TransactionFactory', '$q', function(CreditCardDataFactory, TransactionFactory, $q) {
    this.getKPIs = function() {
      const cardsPromise = CreditCardDataFactory.getCards().$promise;
      const summaryPromise = TransactionFactory.getSummary().$promise;
      return $q.all([cardsPromise, summaryPromise]).then(function(results) {
        const cards = results[0];
        const summary = results[1];
        let totalCreditLimit = 0;
        let totalAvailableCredit = 0;
        let totalOutstanding = 0;
        cards.forEach(function(card) {
          totalCreditLimit += card.creditLimit || 0;
          totalAvailableCredit += card.availableCredit || 0;
          totalOutstanding += card.outstandingAmount || 0;
        });
        return {
          monthlySpend: summary.monthlySpend || 0,
          totalCreditLimit: totalCreditLimit,
          availableCredit: totalAvailableCredit,
          outstandingAmount: totalOutstanding,
          lastUpdated: new Date()
        };
      });
    };
  }]);
})();