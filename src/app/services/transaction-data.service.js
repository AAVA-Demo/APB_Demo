(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', TransactionDataService);
  TransactionDataService.$inject = ['$http', 'API_CONFIG'];
  function TransactionDataService($http, API_CONFIG) {
    var self = this;
    self.getTransactions = function(filterParams) {
      var params = [];
      if (filterParams) {
        if (filterParams.cardId) params.push('cardId=' + filterParams.cardId);
        if (filterParams.startDate) params.push('startDate=' + filterParams.startDate);
        if (filterParams.endDate) params.push('endDate=' + filterParams.endDate);
        if (filterParams.categories) params.push('categories=' + filterParams.categories.join(','));
      }
      var queryString = params.length > 0 ? '?' + params.join('&') : '';
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + queryString)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return self.getMockTransactions();
        });
    };
    self.getMockTransactions = function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var merchants = ['Restaurant A', 'Gas Station B', 'Store C', 'Airline D', 'Cinema E', 'Electric Co', 'Hospital F', 'University G', 'Other H'];
      var transactions = [];
      for (var i = 0; i < 50; i++) {
        var catIndex = Math.floor(Math.random() * categories.length);
        var date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 365));
        transactions.push({
          transactionId: 'txn' + (i + 1),
          cardId: 'card' + (Math.floor(Math.random() * 5) + 1),
          amount: Math.floor(Math.random() * 500) + 10,
          category: categories[catIndex],
          merchant: merchants[catIndex],
          transactionDate: date,
          description: 'Transaction at ' + merchants[catIndex]
        });
      }
      return transactions;
    };
  }
})();