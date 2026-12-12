(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var cache = null;
      var cacheTimestamp = null;
      var CACHE_DURATION = 30000;
      function isCacheValid() {
        return cache && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_DURATION);
      }
      function getTransactions(cardId) {
        if (isCacheValid() && !cardId) {
          return $q.resolve(cache);
        }
        var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions;
        if (cardId) {
          url += '?cardId=' + cardId;
        }
        return $http.get(url)
          .then(function(response) {
            if (!cardId) {
              cache = response.data;
              cacheTimestamp = Date.now();
            }
            return response.data;
          })
          .catch(function(error) {
            if (cache && !cardId) {
              return cache;
            }
            return getMockTransactions(cardId);
          });
      }
      function getMockTransactions(cardId) {
        var allTransactions = [
          {transactionId: 'TXN001', cardId: 'CC001', cardName: 'Platinum Rewards', date: new Date('2024-01-15'), merchant: 'Amazon', category: 'Shopping', amount: 2500, currency: 'USD', status: 'Completed', description: 'Online purchase'},
          {transactionId: 'TXN002', cardId: 'CC001', cardName: 'Platinum Rewards', date: new Date('2024-01-14'), merchant: 'Shell Gas', category: 'Fuel', amount: 850, currency: 'USD', status: 'Completed', description: 'Fuel purchase'},
          {transactionId: 'TXN003', cardId: 'CC002', cardName: 'Gold Cashback', date: new Date('2024-01-13'), merchant: 'Whole Foods', category: 'Food & Dining', amount: 1200, currency: 'USD', status: 'Completed', description: 'Grocery shopping'},
          {transactionId: 'TXN004', cardId: 'CC003', cardName: 'Travel Elite', date: new Date('2024-01-12'), merchant: 'Delta Airlines', category: 'Travel', amount: 8500, currency: 'USD', status: 'Completed', description: 'Flight booking'},
          {transactionId: 'TXN005', cardId: 'CC001', cardName: 'Platinum Rewards', date: new Date('2024-01-11'), merchant: 'Netflix', category: 'Entertainment', amount: 150, currency: 'USD', status: 'Completed', description: 'Subscription'},
          {transactionId: 'TXN006', cardId: 'CC002', cardName: 'Gold Cashback', date: new Date('2024-01-10'), merchant: 'Electric Company', category: 'Utilities', amount: 950, currency: 'USD', status: 'Completed', description: 'Electricity bill'},
          {transactionId: 'TXN007', cardId: 'CC003', cardName: 'Travel Elite', date: new Date('2024-01-09'), merchant: 'City Hospital', category: 'Healthcare', amount: 3500, currency: 'USD', status: 'Completed', description: 'Medical consultation'},
          {transactionId: 'TXN008', cardId: 'CC001', cardName: 'Platinum Rewards', date: new Date('2024-01-08'), merchant: 'Coursera', category: 'Education', amount: 490, currency: 'USD', status: 'Completed', description: 'Online course'},
          {transactionId: 'TXN009', cardId: 'CC002', cardName: 'Gold Cashback', date: new Date('2024-01-07'), merchant: 'Target', category: 'Shopping', amount: 1800, currency: 'USD', status: 'Completed', description: 'Retail purchase'},
          {transactionId: 'TXN010', cardId: 'CC003', cardName: 'Travel Elite', date: new Date('2024-01-06'), merchant: 'Starbucks', category: 'Food & Dining', amount: 450, currency: 'USD', status: 'Completed', description: 'Coffee'},
          {transactionId: 'TXN011', cardId: 'CC001', cardName: 'Platinum Rewards', date: new Date('2023-12-28'), merchant: 'Best Buy', category: 'Shopping', amount: 5600, currency: 'USD', status: 'Completed', description: 'Electronics'},
          {transactionId: 'TXN012', cardId: 'CC002', cardName: 'Gold Cashback', date: new Date('2023-12-25'), merchant: 'Restaurant', category: 'Food & Dining', amount: 2200, currency: 'USD', status: 'Completed', description: 'Dinner'},
          {transactionId: 'TXN013', cardId: 'CC003', cardName: 'Travel Elite', date: new Date('2023-12-20'), merchant: 'Hilton Hotel', category: 'Travel', amount: 7800, currency: 'USD', status: 'Completed', description: 'Hotel stay'},
          {transactionId: 'TXN014', cardId: 'CC001', cardName: 'Platinum Rewards', date: new Date('2023-12-15'), merchant: 'Gym Membership', category: 'Healthcare', amount: 890, currency: 'USD', status: 'Completed', description: 'Monthly membership'},
          {transactionId: 'TXN015', cardId: 'CC002', cardName: 'Gold Cashback', date: new Date('2023-12-10'), merchant: 'Miscellaneous', category: 'Miscellaneous', amount: 320, currency: 'USD', status: 'Completed', description: 'Other expenses'}
        ];
        if (cardId) {
          return allTransactions.filter(function(txn) {
            return txn.cardId === cardId;
          });
        }
        return allTransactions;
      }
      function getTransactionById(transactionId) {
        return getTransactions().then(function(transactions) {
          return transactions.find(function(txn) {
            return txn.transactionId === transactionId;
          });
        });
      }
      function clearCache() {
        cache = null;
        cacheTimestamp = null;
      }
      return {
        getTransactions: getTransactions,
        getTransactionById: getTransactionById,
        clearCache: clearCache
      };
    }]);
})();