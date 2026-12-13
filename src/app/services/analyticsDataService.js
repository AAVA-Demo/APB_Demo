(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getAnalytics = function(userId, timeRange) {
        var mockData = {
          userId: userId,
          categoryWiseSpend: [
            { category: 'Food & Dining', amount: 8500, transactionCount: 25, percentage: 20 },
            { category: 'Fuel', amount: 4200, transactionCount: 15, percentage: 10 },
            { category: 'Shopping', amount: 12000, transactionCount: 18, percentage: 28 },
            { category: 'Travel', amount: 6500, transactionCount: 8, percentage: 15 },
            { category: 'Entertainment', amount: 3200, transactionCount: 12, percentage: 7.5 },
            { category: 'Utilities', amount: 2800, transactionCount: 6, percentage: 6.5 },
            { category: 'Healthcare', amount: 2100, transactionCount: 4, percentage: 5 },
            { category: 'Education', amount: 1500, transactionCount: 3, percentage: 3.5 },
            { category: 'Miscellaneous', amount: 1550.75, transactionCount: 10, percentage: 4.5 }
          ],
          monthlyTrends: [
            { month: 'Jan 2024', totalSpend: 42350.75 },
            { month: 'Feb 2024', totalSpend: 38200 },
            { month: 'Mar 2024', totalSpend: 45600 },
            { month: 'Apr 2024', totalSpend: 41000 },
            { month: 'May 2024', totalSpend: 39500 },
            { month: 'Jun 2024', totalSpend: 43200 },
            { month: 'Jul 2024', totalSpend: 46800 },
            { month: 'Aug 2024', totalSpend: 44500 },
            { month: 'Sep 2024', totalSpend: 42000 },
            { month: 'Oct 2024', totalSpend: 47200 },
            { month: 'Nov 2024', totalSpend: 45000 },
            { month: 'Dec 2024', totalSpend: 48900 }
          ],
          timeRange: timeRange,
          lastUpdated: new Date()
        };
        return $q.resolve(mockData);
      };
    }]);
})();