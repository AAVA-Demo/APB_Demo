(function() {
  'use strict';
  angular.module('app.cardManagement')
    .service('CardManagementService', ['CreditCardDataFactory', 'TransactionDataFactory', '$q', function(CreditCardDataFactory, TransactionDataFactory, $q) {
      var selectedCardId = null;
      this.loadAllCards = function() {
        return CreditCardDataFactory.fetchAllCards();
      };
      this.selectCard = function(cardId) {
        selectedCardId = cardId;
      };
      this.getSelectedCardId = function() {
        return selectedCardId;
      };
      this.getCardDetails = function(cardId) {
        return CreditCardDataFactory.getCardById(cardId);
      };
      this.getCardSpendingSummary = function(cardId) {
        return TransactionDataFactory.fetchCardTransactions(cardId).then(function(transactions) {
          var currentMonth = new Date().getMonth();
          var currentYear = new Date().getFullYear();
          var currentMonthTxns = transactions.filter(function(txn) {
            var txnDate = new Date(txn.date);
            return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
          });
          var lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
          var lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
          var lastMonthTxns = transactions.filter(function(txn) {
            var txnDate = new Date(txn.date);
            return txnDate.getMonth() === lastMonth && txnDate.getFullYear() === lastMonthYear;
          });
          var ytdTxns = transactions.filter(function(txn) {
            return new Date(txn.date).getFullYear() === currentYear;
          });
          var currentMonthSpend = currentMonthTxns.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          var lastMonthSpend = lastMonthTxns.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          var yearToDateSpend = ytdTxns.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          var categorySpend = {};
          currentMonthTxns.forEach(function(txn) {
            categorySpend[txn.category] = (categorySpend[txn.category] || 0) + txn.amount;
          });
          var topCategory = Object.keys(categorySpend).reduce(function(a, b) {
            return categorySpend[a] > categorySpend[b] ? a : b;
          }, '');
          return {
            cardId: cardId,
            currentMonthSpend: currentMonthSpend,
            lastMonthSpend: lastMonthSpend,
            yearToDateSpend: yearToDateSpend,
            transactionCount: currentMonthTxns.length,
            averageTransactionAmount: currentMonthTxns.length > 0 ? currentMonthSpend / currentMonthTxns.length : 0,
            topSpendingCategory: topCategory,
            categoryBreakdown: categorySpend
          };
        });
      };
    }]);
})();