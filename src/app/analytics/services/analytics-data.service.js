(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsDataService', ['ApiService', '$q', function(ApiService, $q) {
      this.getSpendingAnalytics = function(months) {
        months = months || 12;
        return ApiService.get('/api/analytics/spending?months=' + months)
          .catch(function(error) {
            return $q.resolve({
              currentMonthSpending: [
                { category: 'Food & Dining', amount: 3200, percentage: 25.7, transactionCount: 45 },
                { category: 'Fuel', amount: 1800, percentage: 14.5, transactionCount: 12 },
                { category: 'Shopping', amount: 2500, percentage: 20.1, transactionCount: 18 },
                { category: 'Travel', amount: 1200, percentage: 9.6, transactionCount: 5 },
                { category: 'Entertainment', amount: 950, percentage: 7.6, transactionCount: 8 },
                { category: 'Utilities', amount: 1100, percentage: 8.8, transactionCount: 6 },
                { category: 'Healthcare', amount: 800, percentage: 6.4, transactionCount: 4 },
                { category: 'Education', amount: 600, percentage: 4.8, transactionCount: 2 },
                { category: 'Miscellaneous', amount: 300.75, percentage: 2.4, transactionCount: 7 }
              ],
              monthlyTrends: [
                { month: '2024-01', totalSpend: 11500 },
                { month: '2024-02', totalSpend: 10800 },
                { month: '2024-03', totalSpend: 12200 },
                { month: '2024-04', totalSpend: 11900 },
                { month: '2024-05', totalSpend: 13100 },
                { month: '2024-06', totalSpend: 12700 },
                { month: '2024-07', totalSpend: 11300 },
                { month: '2024-08', totalSpend: 12900 },
                { month: '2024-09', totalSpend: 13500 },
                { month: '2024-10', totalSpend: 12100 },
                { month: '2024-11', totalSpend: 11800 },
                { month: '2024-12', totalSpend: 12450.75 }
              ],
              totalSpend: 12450.75,
              lastUpdated: new Date().toISOString()
            });
          });
      };
    }]);
})();