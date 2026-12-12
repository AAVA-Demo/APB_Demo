(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionService', ['$http', '$q', function($http, $q) {
      function getMonthlySpendTrends() {
        return $http.get('/api/transactions/trends')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Monthly trends fetch error:', error);
            return $q.reject(error);
          });
      }
      
      function getCardWiseSpending(cardId) {
        return $http.get('/api/transactions/card/' + cardId + '/spending')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Card-wise spending fetch error:', error);
            return $q.reject(error);
          });
      }
      
      function getMockMonthlyTrends() {
        return $q.resolve([
          { month: 'Jan 2024', totalSpend: 11200, categoryBreakdown: [] },
          { month: 'Feb 2024', totalSpend: 13450, categoryBreakdown: [] },
          { month: 'Mar 2024', totalSpend: 12100, categoryBreakdown: [] },
          { month: 'Apr 2024', totalSpend: 14800, categoryBreakdown: [] },
          { month: 'May 2024', totalSpend: 12450, categoryBreakdown: [] }
        ]);
      }
      
      function getMockCardWiseSpending() {
        return $q.resolve([
          { cardId: 'card001', cardName: 'Visa **** 1234', totalSpend: 18500, categoryBreakdown: [] },
          { cardId: 'card002', cardName: 'MasterCard **** 5678', totalSpend: 25800, categoryBreakdown: [] },
          { cardId: 'card003', cardName: 'American Express **** 9012', totalSpend: 7449.50, categoryBreakdown: [] }
        ]);
      }
      
      return {
        getMonthlySpendTrends: getMonthlySpendTrends,
        getCardWiseSpending: getCardWiseSpending,
        getMockMonthlyTrends: getMockMonthlyTrends,
        getMockCardWiseSpending: getMockCardWiseSpending
      };
    }]);
})();