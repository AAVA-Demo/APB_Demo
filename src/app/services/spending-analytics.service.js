(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendingAnalyticsService', ['$http', '$q', function($http, $q) {
      this.fetchAnalytics = function(userId, dateRange) {
        var params = '?userId=' + userId;
        if (dateRange && dateRange.start) params += '&startDate=' + dateRange.start;
        if (dateRange && dateRange.end) params += '&endDate=' + dateRange.end;
        return $http.get('/api/analytics/spending' + params).then(function(response) {
          return response.data;
        }).catch(function() {
          var mockCategories = [
            { category: 'Food & Dining', amount: 12500, transactionCount: 85, percentage: 25 },
            { category: 'Fuel', amount: 6500, transactionCount: 42, percentage: 13 },
            { category: 'Shopping', amount: 15000, transactionCount: 65, percentage: 30 },
            { category: 'Travel', amount: 8000, transactionCount: 12, percentage: 16 },
            { category: 'Entertainment', amount: 3500, transactionCount: 28, percentage: 7 },
            { category: 'Utilities', amount: 2000, transactionCount: 15, percentage: 4 },
            { category: 'Healthcare', amount: 1500, transactionCount: 8, percentage: 3 },
            { category: 'Education', amount: 500, transactionCount: 3, percentage: 1 },
            { category: 'Miscellaneous', amount: 500, transactionCount: 10, percentage: 1 }
          ];
          var mockTrends = [];
          for (var i = 11; i >= 0; i--) {
            var d = new Date();
            d.setMonth(d.getMonth() - i);
            var month = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
            mockTrends.push({
              month: month,
              totalSpend: 45000 + Math.random() * 10000,
              categoryBreakdown: mockCategories.map(function(c) {
                return { category: c.category, amount: c.amount * (0.8 + Math.random() * 0.4) };
              })
            });
          }
          return {
            userId: userId,
            dateRange: dateRange || { start: mockTrends[0].month, end: mockTrends[mockTrends.length - 1].month },
            categories: mockCategories,
            monthlyTrends: mockTrends,
            totalSpend: mockCategories.reduce(function(sum, c) { return sum + c.amount; }, 0)
          };
        });
      };
    }]);
})();