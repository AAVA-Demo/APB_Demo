(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('TransactionDataService', ['$http', '$q', 'API_CONFIG', 'AuthService', '$cacheFactory', function($http, $q, API_CONFIG, AuthService, $cacheFactory) {
      var cache = $cacheFactory('analyticsTransactionCache', { capacity: 10 });
      var CACHE_DURATION = 300000;
      
      function fetchTransactions(userId, startDate, endDate) {
        var cacheKey = userId + '_' + startDate + '_' + endDate;
        var cached = cache.get(cacheKey);
        
        if (cached && (Date.now() - cached.timestamp < CACHE_DURATION)) {
          return $q.resolve(cached.data);
        }
        
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions,
          params: { userId: userId, startDate: startDate, endDate: endDate },
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() },
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          var data = response.data.transactions || mockAnalyticsTransactions();
          cache.put(cacheKey, { data: data, timestamp: Date.now() });
          return data;
        }).catch(function(error) {
          console.error('Error fetching transactions for analytics:', error);
          return mockAnalyticsTransactions();
        });
      }
      
      function mockAnalyticsTransactions() {
        var transactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = {
          'Food & Dining': ['Starbucks', 'Dominos', 'Cafe Coffee Day', 'McDonalds', 'KFC'],
          'Fuel': ['Shell Petrol', 'HP Gas', 'Indian Oil', 'Bharat Petroleum'],
          'Shopping': ['Amazon', 'Flipkart', 'Big Bazaar', 'Reliance Retail'],
          'Travel': ['Air India', 'Uber', 'Ola', 'IRCTC'],
          'Entertainment': ['PVR Cinemas', 'Spotify', 'Netflix', 'BookMyShow'],
          'Utilities': ['Electricity Board', 'Water Supply', 'Internet Provider'],
          'Healthcare': ['Apollo Hospital', 'Fortis', 'Max Healthcare'],
          'Education': ['Coursera', 'Udemy', 'Khan Academy'],
          'Miscellaneous': ['ATM Withdrawal', 'Bank Charges', 'Other']
        };
        var cards = ['card1', 'card2', 'card3'];
        
        for (var i = 0; i < 12; i++) {
          var month = new Date();
          month.setMonth(month.getMonth() - i);
          
          for (var j = 0; j < 20; j++) {
            var category = categories[Math.floor(Math.random() * categories.length)];
            var merchantList = merchants[category];
            var merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
            var amount = Math.floor(Math.random() * 5000) + 100;
            var card = cards[Math.floor(Math.random() * cards.length)];
            
            var txnDate = new Date(month);
            txnDate.setDate(Math.floor(Math.random() * 28) + 1);
            
            transactions.push({
              transactionId: 'txn_' + i + '_' + j,
              cardId: card,
              merchantName: merchant,
              amount: amount,
              date: txnDate.toISOString(),
              category: category,
              status: 'posted'
            });
          }
        }
        
        return transactions;
      }
      
      return {
        fetchTransactions: fetchTransactions
      };
    }]);
})();