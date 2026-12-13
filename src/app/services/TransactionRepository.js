(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionRepository', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      const cache = $cacheFactory('transactionCache');
      const API_BASE = '/api';
      
      const mockTransactions = [
        { transactionId: 'TXN001', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 1250, date: new Date('2024-01-15'), merchant: 'Amazon', category: 'Shopping', description: 'Electronics purchase' },
        { transactionId: 'TXN002', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 850, date: new Date('2024-01-18'), merchant: 'Shell', category: 'Fuel', description: 'Fuel refill' },
        { transactionId: 'TXN003', cardId: 'CC002', cardName: 'Gold Cashback', amount: 2100, date: new Date('2024-01-20'), merchant: 'Restaurant', category: 'Food & Dining', description: 'Dinner' },
        { transactionId: 'TXN004', cardId: 'CC003', cardName: 'Travel Elite', amount: 15000, date: new Date('2024-01-22'), merchant: 'Airlines', category: 'Travel', description: 'Flight tickets' },
        { transactionId: 'TXN005', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 450, date: new Date('2024-01-25'), merchant: 'Netflix', category: 'Entertainment', description: 'Subscription' },
        { transactionId: 'TXN006', cardId: 'CC002', cardName: 'Gold Cashback', amount: 1200, date: new Date('2024-01-28'), merchant: 'Electricity Board', category: 'Utilities', description: 'Bill payment' },
        { transactionId: 'TXN007', cardId: 'CC003', cardName: 'Travel Elite', amount: 3500, date: new Date('2024-02-02'), merchant: 'Hospital', category: 'Healthcare', description: 'Medical checkup' },
        { transactionId: 'TXN008', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 5000, date: new Date('2024-02-05'), merchant: 'University', category: 'Education', description: 'Course fee' },
        { transactionId: 'TXN009', cardId: 'CC002', cardName: 'Gold Cashback', amount: 750, date: new Date('2024-02-08'), merchant: 'Grocery Store', category: 'Food & Dining', description: 'Groceries' },
        { transactionId: 'TXN010', cardId: 'CC003', cardName: 'Travel Elite', amount: 320, date: new Date('2024-02-10'), merchant: 'Coffee Shop', category: 'Miscellaneous', description: 'Coffee' }
      ];
      
      return {
        getTransactions: function(cardId, pagination) {
          const cacheKey = 'txn_' + (cardId || 'all') + '_' + (pagination ? pagination.pageNumber : '0');
          const cached = cache.get(cacheKey);
          if (cached) {
            return $q.resolve(cached);
          }
          
          let filtered = mockTransactions;
          if (cardId) {
            filtered = mockTransactions.filter(function(t) { return t.cardId === cardId; });
          }
          
          if (pagination) {
            const start = (pagination.pageNumber - 1) * pagination.pageSize;
            const end = start + pagination.pageSize;
            filtered = filtered.slice(start, end);
          }
          
          return $q.resolve(filtered).then(function(data) {
            cache.put(cacheKey, data);
            return data;
          });
        },
        getTransactionById: function(txnId) {
          return $q.resolve(mockTransactions.find(function(t) { return t.transactionId === txnId; }));
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();