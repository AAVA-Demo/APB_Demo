(function() {
  'use strict';
  angular.module('app.analytics')
    .service('SpendingAnalyticsService', ['$http', '$q', 'DataAggregationFactory', function($http, $q, DataAggregationFactory) {
      var API_BASE = '/api/transactions/analytics';
      var cache = {};
      this.getSpendingData = function(filters) {
        var cacheKey = JSON.stringify(filters);
        if (cache[cacheKey]) {
          return $q.resolve(cache[cacheKey]);
        }
        var params = {
          period: filters.period || 'last12months'
        };
        if (filters.cardId && filters.cardId !== 'all') {
          params.cardId = filters.cardId;
        }
        return $http.get(API_BASE, { params: params })
          .then(function(response) {
            var transactions = response.data.transactions || [];
            var aggregated = {
              categorySpending: DataAggregationFactory.aggregateByCategory(transactions),
              monthlyTrends: DataAggregationFactory.aggregateByMonth(transactions),
              cardWiseSpending: DataAggregationFactory.aggregateByCard(transactions)
            };
            cache[cacheKey] = aggregated;
            return aggregated;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();