(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const self = this;
      self.getTransactionData = function() {
        return $http.get(API_ENDPOINTS.transactions)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching transaction data:', error);
            return $q.reject(error);
          });
      };
      self.getMockTransactionData = function() {
        return $q.resolve({
          categoryData: [
            { category: 'Food & Dining', totalSpend: 1200, transactionCount: 45 },
            { category: 'Fuel', totalSpend: 800, transactionCount: 20 },
            { category: 'Shopping', totalSpend: 1500, transactionCount: 15 },
            { category: 'Travel', totalSpend: 600, transactionCount: 5 },
            { category: 'Entertainment', totalSpend: 400, transactionCount: 10 },
            { category: 'Utilities', totalSpend: 350, transactionCount: 8 },
            { category: 'Healthcare', totalSpend: 250, transactionCount: 4 },
            { category: 'Education', totalSpend: 150, transactionCount: 2 },
            { category: 'Miscellaneous', totalSpend: 200, transactionCount: 12 }
          ],
          trendData: [
            { month: 'Jul 2023', totalSpend: 3800 },
            { month: 'Aug 2023', totalSpend: 4100 },
            { month: 'Sep 2023', totalSpend: 3900 },
            { month: 'Oct 2023', totalSpend: 4300 },
            { month: 'Nov 2023', totalSpend: 4500 },
            { month: 'Dec 2023', totalSpend: 5200 },
            { month: 'Jan 2024', totalSpend: 4250 },
            { month: 'Feb 2024', totalSpend: 3950 },
            { month: 'Mar 2024', totalSpend: 4400 },
            { month: 'Apr 2024', totalSpend: 4100 },
            { month: 'May 2024', totalSpend: 4600 },
            { month: 'Jun 2024', totalSpend: 4800 }
          ],
          transactions: [
            { transactionId: 'T001', cardId: 'C001', amount: 125.50, category: 'Food & Dining', date: new Date('2024-01-15'), merchant: 'Restaurant ABC' },
            { transactionId: 'T002', cardId: 'C002', amount: 60.00, category: 'Fuel', date: new Date('2024-01-14'), merchant: 'Gas Station XYZ' },
            { transactionId: 'T003', cardId: 'C001', amount: 250.00, category: 'Shopping', date: new Date('2024-01-13'), merchant: 'Store 123' }
          ]
        });
      };
    }]);
})();