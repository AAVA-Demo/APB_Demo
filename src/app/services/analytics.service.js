(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', 'TransactionService', 'AuthService', function($http, $q, TransactionService, AuthService) {
      this.getSpendingAnalytics = function(filters) {
        var mockData = {
          userId: AuthService.getUserId(),
          monthlyTrends: [
            {month: 'Jan 2024', totalSpend: 3200},
            {month: 'Feb 2024', totalSpend: 2800},
            {month: 'Mar 2024', totalSpend: 4100},
            {month: 'Apr 2024', totalSpend: 3600},
            {month: 'May 2024', totalSpend: 3900},
            {month: 'Jun 2024', totalSpend: 4500},
            {month: 'Jul 2024', totalSpend: 5200},
            {month: 'Aug 2024', totalSpend: 4800},
            {month: 'Sep 2024', totalSpend: 4300},
            {month: 'Oct 2024', totalSpend: 3700},
            {month: 'Nov 2024', totalSpend: 4600},
            {month: 'Dec 2024', totalSpend: 5100}
          ],
          categoryBreakdown: [
            {category: 'Food & Dining', amount: 12500, percentage: 28},
            {category: 'Fuel', amount: 6800, percentage: 15},
            {category: 'Shopping', amount: 9200, percentage: 21},
            {category: 'Travel', amount: 7500, percentage: 17},
            {category: 'Entertainment', amount: 4300, percentage: 10},
            {category: 'Utilities', amount: 2100, percentage: 5},
            {category: 'Healthcare', amount: 1200, percentage: 3},
            {category: 'Education', amount: 800, percentage: 2},
            {category: 'Miscellaneous', amount: 600, percentage: 1}
          ],
          transactionCount: 1247,
          dateRange: {start: new Date('2024-01-01'), end: new Date('2024-12-31')}
        };
        return $q.resolve(mockData);
      };
    }]);
})();