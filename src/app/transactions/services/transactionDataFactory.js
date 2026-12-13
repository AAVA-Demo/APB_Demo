(function() {
  'use strict';
  angular.module('transactionModule')
    .factory('transactionDataFactory', ['$http', '$q', function($http, $q) {
      var API_BASE = 'https://api.creditcard.demo';

      function generateMockTransactions(page, size) {
        var transactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = ['Amazon', 'Swiggy', 'Indian Oil', 'Big Bazaar', 'MakeMyTrip', 'BookMyShow', 'Electricity Board', 'Apollo Pharmacy', 'Coursera'];
        var cards = ['card001', 'card002', 'card003'];
        var startIndex = (page - 1) * size;
        for (var i = 0; i < size; i++) {
          var idx = startIndex + i;
          transactions.push({
            transactionId: 'txn' + (idx + 1).toString().padStart(6, '0'),
            cardId: cards[idx % 3],
            merchantName: merchants[idx % merchants.length],
            amount: Math.floor(Math.random() * 5000) + 100,
            transactionDate: new Date(Date.now() - Math.floor(Math.random() * 90) * 86400000),
            category: categories[idx % categories.length],
            status: idx % 10 === 0 ? 'Pending' : 'Posted',
            description: 'Transaction at ' + merchants[idx % merchants.length]
          });
        }
        return transactions;
      }

      return {
        fetchTransactions: function(page, size, filter) {
          var params = {
            page: page,
            size: size
          };
          if (filter) {
            if (filter.cardId) params.cardId = filter.cardId;
            if (filter.startDate) params.startDate = filter.startDate;
            if (filter.endDate) params.endDate = filter.endDate;
            if (filter.merchantName) params.merchantName = filter.merchantName;
            if (filter.minAmount) params.minAmount = filter.minAmount;
            if (filter.maxAmount) params.maxAmount = filter.maxAmount;
            if (filter.category) params.category = filter.category;
          }
          return $http.get(API_BASE + '/api/transactions', {params: params})
            .then(function(response) {
              return response.data;
            })
            .catch(function() {
              var mockTransactions = generateMockTransactions(page, size);
              if (filter && filter.cardId) {
                mockTransactions = mockTransactions.filter(function(t) { return t.cardId === filter.cardId; });
              }
              if (filter && filter.merchantName) {
                mockTransactions = mockTransactions.filter(function(t) { return t.merchantName.toLowerCase().indexOf(filter.merchantName.toLowerCase()) !== -1; });
              }
              if (filter && filter.category) {
                mockTransactions = mockTransactions.filter(function(t) { return t.category === filter.category; });
              }
              if (filter && filter.startDate) {
                var start = new Date(filter.startDate);
                mockTransactions = mockTransactions.filter(function(t) { return new Date(t.transactionDate) >= start; });
              }
              if (filter && filter.endDate) {
                var end = new Date(filter.endDate);
                mockTransactions = mockTransactions.filter(function(t) { return new Date(t.transactionDate) <= end; });
              }
              return {
                transactions: mockTransactions,
                totalCount: 100,
                pageNumber: page,
                pageSize: size,
                hasMore: page * size < 100
              };
            });
        },
        fetchTransactionById: function(transactionId) {
          return $http.get(API_BASE + '/api/transactions/' + transactionId)
            .then(function(response) {
              return response.data;
            })
            .catch(function() {
              return {
                transactionId: transactionId,
                cardId: 'card001',
                merchantName: 'Amazon',
                amount: 2500,
                transactionDate: new Date(),
                category: 'Shopping',
                status: 'Posted',
                description: 'Online purchase at Amazon'
              };
            });
        }
      };
    }]);
})();