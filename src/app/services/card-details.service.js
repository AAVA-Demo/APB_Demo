(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDetailsService', CardDetailsService);
  CardDetailsService.$inject = ['CreditCardDataFactory'];
  function CardDetailsService(CreditCardDataFactory) {
    this.enrichCardData = enrichCardData;
    this.getCardSpending = getCardSpending;
    function enrichCardData(cards) {
      return cards.map(function(card) {
        card.utilizationPercentage = (card.currentBalance / card.creditLimit * 100).toFixed(2);
        return card;
      });
    }
    function getCardSpending(cardId) {
      return CreditCardDataFactory.getCardTransactions(cardId, {}).then(function(transactions) {
        var currentMonth = new Date().getMonth();
        var currentYear = new Date().getFullYear();
        var lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        var lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        var currentMonthTxns = transactions.filter(function(t) {
          var d = new Date(t.date);
          return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        });
        var lastMonthTxns = transactions.filter(function(t) {
          var d = new Date(t.date);
          return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
        });
        var currentMonthSpend = currentMonthTxns.reduce(function(sum, t) { return sum + t.amount; }, 0);
        var lastMonthSpend = lastMonthTxns.reduce(function(sum, t) { return sum + t.amount; }, 0);
        var categoryCount = {};
        currentMonthTxns.forEach(function(t) {
          categoryCount[t.category] = (categoryCount[t.category] || 0) + t.amount;
        });
        var topCategory = Object.keys(categoryCount).reduce(function(a, b) {
          return categoryCount[a] > categoryCount[b] ? a : b;
        }, 'N/A');
        return {
          cardId: cardId,
          currentMonthSpend: currentMonthSpend,
          lastMonthSpend: lastMonthSpend,
          topCategory: topCategory,
          transactionCount: currentMonthTxns.length
        };
      });
    }
  }
})();