(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$q', 'AuthService', function($q, AuthService) {
      var self = this;
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var mockTransactions = [];
      var generateMockTransactions = function() {
        var transactions = [];
        var cardIds = ['CC001', 'CC002', 'CC003'];
        var merchants = {
          'Food & Dining': ['Restaurant A', 'Cafe B', 'Pizza Place'],
          'Fuel': ['Gas Station X', 'Petrol Pump Y'],
          'Shopping': ['Mall Store', 'Online Retailer', 'Supermarket'],
          'Travel': ['Airline', 'Hotel', 'Taxi Service'],
          'Entertainment': ['Cinema', 'Concert Hall', 'Streaming Service'],
          'Utilities': ['Electric Company', 'Water Supply', 'Internet Provider'],
          'Healthcare': ['Pharmacy', 'Hospital', 'Clinic'],
          'Education': ['Bookstore', 'Online Course', 'School'],
          'Miscellaneous': ['Misc Store A', 'Misc Store B']
        };
        for (var i = 0; i < 100; i++) {
          var category = categories[Math.floor(Math.random() * categories.length)];
          var merchantList = merchants[category];
          var merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
          var monthsAgo = Math.floor(Math.random() * 6);
          var date = new Date();
          date.setMonth(date.getMonth() - monthsAgo);
          date.setDate(Math.floor(Math.random() * 28) + 1);
          transactions.push({
            transactionId: 'TXN' + (1000 + i),
            cardId: cardIds[Math.floor(Math.random() * cardIds.length)],
            amount: Math.floor(Math.random() * 500) + 10,
            category: category,
            merchantName: merchant,
            transactionDate: date,
            description: category + ' purchase at ' + merchant
          });
        }
        return transactions;
      };
      mockTransactions = generateMockTransactions();
      self.getTransactions = function() {
        var deferred = $q.defer();
        AuthService.validateSession().then(function() {
          setTimeout(function() {
            deferred.resolve(angular.copy(mockTransactions));
          }, 500);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();