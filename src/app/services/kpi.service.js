(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIService', ['CreditCardService', '$q', function(CreditCardService, $q) {
    this.getKPISummary = function() {
      return CreditCardService.getAllCards().then(function(cards) {
        const summary = {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          cardCount: cards.length,
          lastUpdated: new Date()
        };
        cards.forEach(function(card) {
          summary.totalMonthlySpend += card.currentMonthSpend || 0;
          summary.totalCreditLimit += card.totalLimit || 0;
          summary.totalAvailableCredit += card.availableCredit || 0;
          summary.totalOutstanding += card.outstandingAmount || 0;
        });
        return summary;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  KPIService.$inject = ['CreditCardService', '$q'];
})();