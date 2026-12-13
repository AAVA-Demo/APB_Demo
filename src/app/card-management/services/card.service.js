(function() {
  'use strict';
  angular.module('creditCard.management').service('CardService', CardService);
  CardService.$inject = ['CardApiService', 'TransactionApiService', 'UserProfileApiService', '$q'];
  function CardService(CardApiService, TransactionApiService, UserProfileApiService, $q) {
    this.getUserCards = function(userId) {
      return UserProfileApiService.getUserProfile(userId).then(function(profile) {
        const cardPromises = profile.cardIds.map(function(cardId) {
          return $q.all({
            card: CardApiService.getCardDetails(cardId),
            transactions: TransactionApiService.getCardTransactions(cardId)
          }).then(function(result) {
            const card = result.card;
            const transactions = result.transactions;
            card.spendSummary = calculateSpendSummary(transactions);
            return card;
          });
        });
        return $q.all(cardPromises);
      });
    };
    function calculateSpendSummary(transactions) {
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      let currentMonthSpend = 0;
      let lastMonthSpend = 0;
      const monthlyTrend = [];
      transactions.forEach(function(txn) {
        const txnDate = new Date(txn.date);
        const txnMonth = txnDate.getMonth();
        const txnYear = txnDate.getFullYear();
        if (txnYear === currentYear && txnMonth === currentMonth) {
          currentMonthSpend += txn.amount;
        }
        if (txnYear === currentYear && txnMonth === currentMonth - 1) {
          lastMonthSpend += txn.amount;
        }
      });
      for (let i = 11; i >= 0; i--) {
        const d = new Date(currentYear, currentMonth - i, 1);
        const monthName = d.toLocaleString('default', { month: 'short', year: 'numeric' });
        const monthSpend = transactions.filter(function(t) {
          const td = new Date(t.date);
          return td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear();
        }).reduce(function(sum, t) { return sum + t.amount; }, 0);
        monthlyTrend.push({ month: monthName, spend: monthSpend });
      }
      return {
        currentMonthSpend: currentMonthSpend,
        lastMonthSpend: lastMonthSpend,
        monthlyTrend: monthlyTrend,
        utilizationPercentage: 0
      };
    }
  }
})();