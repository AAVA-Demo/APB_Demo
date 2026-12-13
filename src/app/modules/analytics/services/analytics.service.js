(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsService', AnalyticsService);
  AnalyticsService.$inject = ['$http', '$q', 'API_CONFIG'];
  function AnalyticsService($http, $q, API_CONFIG) {
    var cache = { data: null, timestamp: null, ttl: 300000 };
    this.getSpendingData = function(userId, dateRange) {
      var now = Date.now();
      if (cache.data && cache.timestamp && (now - cache.timestamp) < cache.ttl) {
        return $q.resolve(cache.data);
      }
      return $http.get(API_CONFIG.baseUrl + '/api/analytics/spending', {
        params: {
          userId: userId,
          startDate: dateRange.startDate,
          endDate: dateRange.endDate
        },
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        cache.data = response.data;
        cache.timestamp = now;
        return response.data;
      }).catch(function(error) {
        if (cache.data) {
          return cache.data;
        }
        return $q.reject(error);
      });
    };
    this.getMockSpendingData = function(userId, dateRange) {
      var mockData = {
        userId: userId,
        period: dateRange,
        monthlyTrends: [
          { month: '2023-02', totalSpend: 32500 },
          { month: '2023-03', totalSpend: 38200 },
          { month: '2023-04', totalSpend: 29800 },
          { month: '2023-05', totalSpend: 42100 },
          { month: '2023-06', totalSpend: 35600 },
          { month: '2023-07', totalSpend: 48900 },
          { month: '2023-08', totalSpend: 41200 },
          { month: '2023-09', totalSpend: 39500 },
          { month: '2023-10', totalSpend: 44800 },
          { month: '2023-11', totalSpend: 38900 },
          { month: '2023-12', totalSpend: 52300 },
          { month: '2024-01', totalSpend: 45230 }
        ],
        categoryBreakdown: [
          { category: 'Food & Dining', amount: 12500, percentage: 27.6, transactionCount: 45 },
          { category: 'Fuel', amount: 8200, percentage: 18.1, transactionCount: 22 },
          { category: 'Shopping', amount: 9800, percentage: 21.7, transactionCount: 18 },
          { category: 'Travel', amount: 5600, percentage: 12.4, transactionCount: 8 },
          { category: 'Entertainment', amount: 3200, percentage: 7.1, transactionCount: 12 },
          { category: 'Utilities', amount: 2800, percentage: 6.2, transactionCount: 6 },
          { category: 'Healthcare', amount: 1500, percentage: 3.3, transactionCount: 4 },
          { category: 'Education', amount: 1130, percentage: 2.5, transactionCount: 2 },
          { category: 'Miscellaneous', amount: 500, percentage: 1.1, transactionCount: 3 }
        ]
      };
      cache.data = mockData;
      cache.timestamp = Date.now();
      return $q.resolve(mockData);
    };
  }
})();