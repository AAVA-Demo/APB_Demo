(function() {
  'use strict';
  angular.module('analyticsModule').factory('analyticsService', ['$http', '$q', function($http, $q) {
    return {
      getSpendingAnalytics: function(months) {
        return $http.get('https://api.creditcard.demo/api/analytics/spending?months=' + months).then(function(response) {
          return response.data || {
            userId: 'user123',
            month: '2024-12',
            totalSpend: 13700,
            categoryBreakdown: [
              {category: 'Food & Dining', amount: 4200, transactionCount: 18, percentageOfTotal: 30.66},
              {category: 'Fuel', amount: 2800, transactionCount: 8, percentageOfTotal: 20.44},
              {category: 'Shopping', amount: 3100, transactionCount: 12, percentageOfTotal: 22.63},
              {category: 'Travel', amount: 1500, transactionCount: 3, percentageOfTotal: 10.95},
              {category: 'Entertainment', amount: 1200, transactionCount: 5, percentageOfTotal: 8.76},
              {category: 'Utilities', amount: 500, transactionCount: 2, percentageOfTotal: 3.65},
              {category: 'Healthcare', amount: 200, transactionCount: 1, percentageOfTotal: 1.46},
              {category: 'Education', amount: 100, transactionCount: 1, percentageOfTotal: 0.73},
              {category: 'Miscellaneous', amount: 100, transactionCount: 1, percentageOfTotal: 0.73}
            ],
            monthlyTrend: [
              {month: '2024-01', amount: 12500},
              {month: '2024-02', amount: 11800},
              {month: '2024-03', amount: 13200},
              {month: '2024-04', amount: 14100},
              {month: '2024-05', amount: 13900},
              {month: '2024-06', amount: 12700},
              {month: '2024-07', amount: 13400},
              {month: '2024-08', amount: 14500},
              {month: '2024-09', amount: 13100},
              {month: '2024-10', amount: 14800},
              {month: '2024-11', amount: 13600},
              {month: '2024-12', amount: 13700}
            ]
          };
        }).catch(function() {
          return {categoryBreakdown: [], monthlyTrend: []};
        });
      }
    };
  }]);
})();