(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .factory('TransactionDataService', ['$http', '$q', 'API_CONFIG', 'AuthService', '$cacheFactory', function($http, $q, API_CONFIG, AuthService, $cacheFactory) {
      var cache = $cacheFactory('transactionCache');
      
      function fetchTransactions(userId, page, pageSize) {
        page = page || 1;
        pageSize = pageSize || 50;
        var cacheKey = userId + '_' + page + '_' + pageSize;
        var cached = cache.get(cacheKey);
        
        if (cached) {
          return $q.resolve(cached);
        }
        
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions,
          params: { userId: userId, page: page, size: pageSize },
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() },
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          var data = response.data || mockTransactions(page, pageSize);
          cache.put(cacheKey, data);
          return data;
        }).catch(function(error) {
          console.error('Error fetching transactions:', error);
          return mockTransactions(page, pageSize);
        });
      }
      
      function mockTransactions(page, pageSize) {
        var allTransactions = [
          { transactionId: 'txn1', cardId: 'card1', merchantName: 'Starbucks', amount: 450, date: '2024-01-15T10:30:00Z', category: 'Food & Dining', description: 'Coffee and snacks', status: 'posted' },
          { transactionId: 'txn2', cardId: 'card2', merchantName: 'Shell Petrol', amount: 2500, date: '2024-01-14T08:15:00Z', category: 'Fuel', description: 'Fuel refill', status: 'posted' },
          { transactionId: 'txn3', cardId: 'card1', merchantName: 'Amazon', amount: 3200, date: '2024-01-13T14:20:00Z', category: 'Shopping', description: 'Electronics purchase', status: 'posted' },
          { transactionId: 'txn4', cardId: 'card3', merchantName: 'Air India', amount: 15000, date: '2024-01-12T06:00:00Z', category: 'Travel', description: 'Flight booking', status: 'posted' },
          { transactionId: 'txn5', cardId: 'card2', merchantName: 'PVR Cinemas', amount: 800, date: '2024-01-11T19:30:00Z', category: 'Entertainment', description: 'Movie tickets', status: 'posted' },
          { transactionId: 'txn6', cardId: 'card1', merchantName: 'Electricity Board', amount: 1200, date: '2024-01-10T12:00:00Z', category: 'Utilities', description: 'Electricity bill', status: 'posted' },
          { transactionId: 'txn7', cardId: 'card3', merchantName: 'Apollo Hospital', amount: 5000, date: '2024-01-09T11:00:00Z', category: 'Healthcare', description: 'Medical consultation', status: 'posted' },
          { transactionId: 'txn8', cardId: 'card2', merchantName: 'Coursera', amount: 3500, date: '2024-01-08T09:00:00Z', category: 'Education', description: 'Online course', status: 'posted' },
          { transactionId: 'txn9', cardId: 'card1', merchantName: 'Uber', amount: 350, date: '2024-01-07T18:45:00Z', category: 'Travel', description: 'Cab ride', status: 'posted' },
          { transactionId: 'txn10', cardId: 'card3', merchantName: 'Dominos', amount: 650, date: '2024-01-06T20:00:00Z', category: 'Food & Dining', description: 'Pizza delivery', status: 'posted' },
          { transactionId: 'txn11', cardId: 'card2', merchantName: 'Flipkart', amount: 2200, date: '2024-01-05T15:30:00Z', category: 'Shopping', description: 'Clothing purchase', status: 'posted' },
          { transactionId: 'txn12', cardId: 'card1', merchantName: 'HP Gas', amount: 950, date: '2024-01-04T10:00:00Z', category: 'Utilities', description: 'Gas cylinder', status: 'posted' },
          { transactionId: 'txn13', cardId: 'card3', merchantName: 'Spotify', amount: 199, date: '2024-01-03T08:00:00Z', category: 'Entertainment', description: 'Music subscription', status: 'posted' },
          { transactionId: 'txn14', cardId: 'card2', merchantName: 'Big Bazaar', amount: 4500, date: '2024-01-02T16:00:00Z', category: 'Shopping', description: 'Grocery shopping', status: 'posted' },
          { transactionId: 'txn15', cardId: 'card1', merchantName: 'Cafe Coffee Day', amount: 320, date: '2024-01-01T11:30:00Z', category: 'Food & Dining', description: 'Coffee', status: 'posted' }
        ];
        
        var start = (page - 1) * pageSize;
        var end = start + pageSize;
        var transactions = allTransactions.slice(start, end);
        
        return {
          transactions: transactions,
          totalCount: allTransactions.length,
          pageSize: pageSize,
          currentPage: page
        };
      }
      
      return {
        fetchTransactions: fetchTransactions
      };
    }]);
})();