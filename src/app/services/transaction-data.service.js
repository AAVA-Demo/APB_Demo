(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', TransactionDataService]);
  function TransactionDataService($http, $q) {
    var service = this;
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    function generateMockTransactions(dateRange) {
      var transactions = [];
      var start = new Date(dateRange.start);
      var end = new Date(dateRange.end);
      var monthsDiff = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
      for (var i = 0; i <= monthsDiff; i++) {
        var month = new Date(start.getFullYear(), start.getMonth() + i, 1);
        for (var j = 0; j < 20; j++) {
          transactions.push({
            id: 't' + i + '_' + j,
            cardId: 'c' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.random() * 500 + 50,
            category: categories[Math.floor(Math.random() * categories.length)],
            date: new Date(month.getFullYear(), month.getMonth(), Math.floor(Math.random() * 28) + 1),
            description: 'Transaction ' + j
          });
        }
      }
      return transactions;
    }
    service.getTransactions = function(dateRange) {
      return $q(function(resolve, reject) {
        setTimeout(function() {
          resolve(generateMockTransactions(dateRange));
        }, 800);
      });
    };
  }
})();