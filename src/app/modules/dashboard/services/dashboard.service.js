(function() {
  'use strict';
  angular.module('dashboardModule').service('DashboardService', ['CreditCardFactory', 'TransactionService', '$q', function(CreditCardFactory, TransactionService, $q) {
    this.getKPIs = (userId) => {
      return $q.all({
        cards: CreditCardFactory.fetchAllCards(userId),
        monthlySpend: TransactionService.getMonthlySpend(userId),
        outstanding: TransactionService.getOutstandingAmount(userId)
      }).then(results => {
        const totalCreditLimit = results.cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
        const availableCredit = results.cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
        return {
          monthlySpend: results.monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: results.outstanding,
          lastUpdated: new Date()
        };
      });
    };
  }]);
})();