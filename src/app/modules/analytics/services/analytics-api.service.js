(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsApiService', ['$http', '$q', 'API_CONFIG', 'CategoryAggregator', function($http, $q, API_CONFIG, CategoryAggregator) {
      var self = this;
      self.getCategorySpending = function(userId, dateRange) {
        var deferred = $q.defer();
        var params = {
          userId: userId || 'user123',
          startDate: dateRange.startDate,
          endDate: dateRange.endDate
        };
        $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.categoryAnalytics,
          params: params,
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          var transactions = response.data.transactions || [];
          var aggregated = CategoryAggregator.aggregateByCategory(transactions);
          deferred.resolve({
            userId: userId,
            dateRange: dateRange,
            categories: aggregated.categories,
            totalSpend: aggregated.totalSpend
          });
        }).catch(function(error) {
          console.error('Analytics API Error:', error);
          var mockData = self._getMockData(userId, dateRange);
          deferred.resolve(mockData);
        });
        return deferred.promise;
      };
      self._getMockData = function(userId, dateRange) {
        var transactions = [
          { transactionId: 'txn-001', date: '2025-12-05', merchant: 'Restaurant ABC', amount: 45.50, cardId: 'card-001', categoryId: 'food-dining' },
          { transactionId: 'txn-002', date: '2025-12-10', merchant: 'Gas Station XYZ', amount: 60.00, cardId: 'card-002', categoryId: 'fuel' },
          { transactionId: 'txn-003', date: '2025-12-12', merchant: 'Online Store', amount: 120.00, cardId: 'card-001', categoryId: 'shopping' },
          { transactionId: 'txn-004', date: '2025-12-15', merchant: 'Airline Booking', amount: 350.00, cardId: 'card-003', categoryId: 'travel' },
          { transactionId: 'txn-005', date: '2025-12-18', merchant: 'Movie Theater', amount: 25.00, cardId: 'card-002', categoryId: 'entertainment' },
          { transactionId: 'txn-006', date: '2025-12-20', merchant: 'Electric Company', amount: 85.00, cardId: 'card-001', categoryId: 'utilities' },
          { transactionId: 'txn-007', date: '2025-12-22', merchant: 'Pharmacy', amount: 40.00, cardId: 'card-003', categoryId: 'healthcare' },
          { transactionId: 'txn-008', date: '2025-12-25', merchant: 'Online Course', amount: 99.00, cardId: 'card-002', categoryId: 'education' },
          { transactionId: 'txn-009', date: '2025-12-28', merchant: 'Grocery Store', amount: 150.00, cardId: 'card-001', categoryId: 'food-dining' },
          { transactionId: 'txn-010', date: '2025-12-30', merchant: 'Miscellaneous', amount: 30.00, cardId: 'card-003', categoryId: 'miscellaneous' }
        ];
        var aggregated = CategoryAggregator.aggregateByCategory(transactions);
        return {
          userId: userId,
          dateRange: dateRange,
          categories: aggregated.categories,
          totalSpend: aggregated.totalSpend
        };
      };
    }]);
})();