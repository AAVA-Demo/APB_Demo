(function() {
  'use strict';
  angular.module('transactionModule')
    .factory('TransactionFilterFactory', [function() {
      return {
        filterByCategory: function(transactions, category) {
          if (!category || category === 'all') return transactions;
          return transactions.filter(function(t) {
            return t.category === category;
          });
        },
        filterByDateRange: function(transactions, startDate, endDate) {
          if (!startDate || !endDate) return transactions;
          return transactions.filter(function(t) {
            var tDate = new Date(t.transactionDate);
            return tDate >= startDate && tDate <= endDate;
          });
        },
        filterByCard: function(transactions, cardId) {
          if (!cardId || cardId === 'all') return transactions;
          return transactions.filter(function(t) {
            return t.cardId === cardId;
          });
        }
      };
    }]);
})();