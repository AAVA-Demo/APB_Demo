angular.module('creditCardApp')
  .factory('TransactionFilterFactory', [function() {
    return {
      filterByCard: function(transactions, cardId) {
        return cardId ? transactions.filter(t => t.cardId === cardId) : transactions;
      },
      filterByDateRange: function(transactions, startDate, endDate) {
        if (!startDate && !endDate) return transactions;
        return transactions.filter(t => {
          const txnDate = new Date(t.transactionDate);
          if (startDate && txnDate < new Date(startDate)) return false;
          if (endDate && txnDate > new Date(endDate)) return false;
          return true;
        });
      }
    };
  }]);