(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', 'AuthService', 'API_CONFIG', function($http, $q, AuthService, API_CONFIG) {
      
      this.getTransactions = function(startDate, endDate, cardId) {
        const token = AuthService.getAuthToken();
        const params = {
          startDate: startDate ? startDate.toISOString() : undefined,
          endDate: endDate ? endDate.toISOString() : undefined,
          cardId: cardId
        };
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions,
          params: params,
          headers: { 'Authorization': 'Bearer ' + token },
          timeout: 5000
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      
      this.getMockTransactions = function(months) {
        const transactions = [];
        const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        const now = new Date();
        for (let i = 0; i < months; i++) {
          const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
          for (let j = 0; j < 20; j++) {
            transactions.push({
              id: 'txn-' + i + '-' + j,
              cardId: 'card-' + (Math.floor(Math.random() * 3) + 1),
              amount: Math.random() * 500 + 10,
              category: categories[Math.floor(Math.random() * categories.length)],
              date: new Date(monthDate.getFullYear(), monthDate.getMonth(), Math.floor(Math.random() * 28) + 1),
              description: 'Transaction ' + j
            });
          }
        }
        return $q.resolve(transactions);
      };
    }]);
})();