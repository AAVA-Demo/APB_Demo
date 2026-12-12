(function() {
  'use strict';
  angular.module('cardManagement')
    .service('TransactionService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      this.getCardTransactions = function(cardId) {
        return $http.get('/api/cards/' + cardId + '/transactions', {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return getMockTransactions(cardId);
        });
      };
      function getMockTransactions(cardId) {
        var mockData = [
          { transactionId: 'T001', cardId: cardId, amount: 1250, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: new Date('2024-01-15'), description: 'Dinner' },
          { transactionId: 'T002', cardId: cardId, amount: 3500, category: 'Shopping', merchant: 'Mall XYZ', transactionDate: new Date('2024-01-18'), description: 'Clothing' },
          { transactionId: 'T003', cardId: cardId, amount: 2000, category: 'Fuel', merchant: 'Gas Station', transactionDate: new Date('2024-01-20'), description: 'Fuel' }
        ];
        return $q.resolve(mockData);
      }
    }]);
})();