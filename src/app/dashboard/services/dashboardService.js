(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('dashboardService', ['creditCardDataFactory', 'transactionFactory', '$q', function(creditCardDataFactory, transactionFactory, $q) {
      let cachedKPIs = null;
      this.loadKPIs = function(userId) {
        const promises = {
          cards: creditCardDataFactory.getAllCards(userId),
          transactions: transactionFactory.getMonthlyTransactions(userId)
        };
        return $q.all(promises).then(results => {
          const cards = results.cards || [];
          const transactions = results.transactions || [];
          const totalCreditLimit = cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
          const availableCredit = cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
          const outstandingAmount = cards.reduce((sum, card) => sum + (card.outstandingBalance || 0), 0);
          const monthlySpend = transactions.reduce((sum, txn) => sum + (txn.amount || 0), 0);
          const creditUtilization = totalCreditLimit > 0 ? ((totalCreditLimit - availableCredit) / totalCreditLimit * 100) : 0;
          cachedKPIs = {
            userId: userId,
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            creditUtilization: creditUtilization.toFixed(2),
            cardCount: cards.length,
            lastUpdated: new Date()
          };
          return cachedKPIs;
        });
      };
      this.getCachedKPIs = function() {
        return cachedKPIs;
      };
    }]);
})();