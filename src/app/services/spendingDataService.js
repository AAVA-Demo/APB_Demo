(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('SpendingDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getSpendingAnalytics = function(userId, dateRange) {
        var mockData = {
          userId: userId,
          categoryWiseSpending: [
            { categoryName: 'Food & Dining', totalAmount: 8500, transactionCount: 25, percentage: 20, color: '#FF6384' },
            { categoryName: 'Fuel', totalAmount: 4200, transactionCount: 15, percentage: 10, color: '#36A2EB' },
            { categoryName: 'Shopping', totalAmount: 12000, transactionCount: 18, percentage: 28, color: '#FFCE56' },
            { categoryName: 'Travel', totalAmount: 6500, transactionCount: 8, percentage: 15, color: '#4BC0C0' },
            { categoryName: 'Entertainment', totalAmount: 3200, transactionCount: 12, percentage: 7.5, color: '#9966FF' },
            { categoryName: 'Utilities', totalAmount: 2800, transactionCount: 6, percentage: 6.5, color: '#FF9F40' },
            { categoryName: 'Healthcare', totalAmount: 2100, transactionCount: 4, percentage: 5, color: '#FF6384' },
            { categoryName: 'Education', totalAmount: 1500, transactionCount: 3, percentage: 3.5, color: '#C9CBCF' },
            { categoryName: 'Miscellaneous', totalAmount: 1550.75, transactionCount: 10, percentage: 4.5, color: '#4BC0C0' }
          ],
          monthlyTrends: [
            { month: 'Jan 2024', year: 2024, totalSpend: 42350.75 },
            { month: 'Feb 2024', year: 2024, totalSpend: 38200 },
            { month: 'Mar 2024', year: 2024, totalSpend: 45600 },
            { month: 'Apr 2024', year: 2024, totalSpend: 41000 },
            { month: 'May 2024', year: 2024, totalSpend: 39500 },
            { month: 'Jun 2024', year: 2024, totalSpend: 43200 },
            { month: 'Jul 2024', year: 2024, totalSpend: 46800 },
            { month: 'Aug 2024', year: 2024, totalSpend: 44500 },
            { month: 'Sep 2024', year: 2024, totalSpend: 42000 },
            { month: 'Oct 2024', year: 2024, totalSpend: 47200 },
            { month: 'Nov 2024', year: 2024, totalSpend: 45000 },
            { month: 'Dec 2024', year: 2024, totalSpend: 48900 }
          ],
          dateRange: dateRange,
          totalSpend: 42350.75
        };
        return $q.resolve(mockData);
      };
    }]);
})();