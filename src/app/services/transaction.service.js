(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      var cache = {};
      var CACHE_TTL = 300000;

      function generateMockTransactions(cardId, page, size) {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = ['Amazon', 'Walmart', 'Shell Gas', 'Starbucks', 'Netflix', 'Uber', 'Target', 'CVS Pharmacy', 'Best Buy', 'Whole Foods'];
        var transactions = [];
        var total = 500;
        var start = (page - 1) * size;
        var end = Math.min(start + size, total);
        
        for (var i = start; i < end; i++) {
          var date = new Date();
          date.setDate(date.getDate() - Math.floor(Math.random() * 90));
          transactions.push({
            transactionId: 'txn' + (i + 1),
            cardId: cardId || 'card001',
            cardLast4: '1234',
            merchantName: merchants[Math.floor(Math.random() * merchants.length)],
            amount: Math.round((Math.random() * 500 + 10) * 100) / 100,
            currency: 'USD',
            transactionDate: date.toISOString(),
            category: categories[Math.floor(Math.random() * categories.length)],
            status: Math.random() > 0.1 ? 'Posted' : 'Pending',
            description: 'Transaction at merchant'
          });
        }
        return { transactions: transactions, totalCount: total };
      }

      self.getTransactions = function(cardId, filters, page, size) {
        var cacheKey = JSON.stringify({ cardId: cardId, filters: filters, page: page, size: size });
        var cached = cache[cacheKey];
        if (cached && (Date.now() - cached.time < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        var data = generateMockTransactions(cardId, page, size);
        cache[cacheKey] = { data: data, time: Date.now() };
        return $q.resolve(data);
      };
    }]);
})();