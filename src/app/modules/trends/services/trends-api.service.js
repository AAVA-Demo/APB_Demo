(function() {
  'use strict';
  angular.module('creditCard.trends')
    .service('TrendsApiService', ['$http', '$q', 'API_CONFIG', 'TimeSeriesProcessor', 'TrendsCacheService', function($http, $q, API_CONFIG, TimeSeriesProcessor, TrendsCacheService) {
      var self = this;
      self.getMonthlyTrends = function(userId, months) {
        var deferred = $q.defer();
        var cacheKey = userId + '_' + months;
        var cached = TrendsCacheService.get(cacheKey);
        if (cached) {
          deferred.resolve(cached);
          return deferred.promise;
        }
        $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.monthlyTrends,
          params: { userId: userId || 'user123', months: months || 12 },
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          var rawData = response.data;
          var processed = TimeSeriesProcessor.processMonthlyData(rawData);
          var result = {
            userId: userId,
            cards: processed.cards,
            aggregatedTrend: processed.aggregatedTrend
          };
          TrendsCacheService.put(cacheKey, result);
          deferred.resolve(result);
        }).catch(function(error) {
          console.error('Trends API Error:', error);
          var mockData = self._getMockData(userId, months);
          deferred.resolve(mockData);
        });
        return deferred.promise;
      };
      self._getMockData = function(userId, months) {
        var cards = [
          {
            cardId: 'card-001',
            cardName: 'Visa *1234',
            cardType: 'Visa',
            monthlySpend: [
              { month: '2025-01', year: 2025, amount: 1200, transactionCount: 15 },
              { month: '2025-02', year: 2025, amount: 1350, transactionCount: 18 },
              { month: '2025-03', year: 2025, amount: 1100, transactionCount: 12 },
              { month: '2025-04', year: 2025, amount: 1400, transactionCount: 20 },
              { month: '2025-05', year: 2025, amount: 1250, transactionCount: 16 },
              { month: '2025-06', year: 2025, amount: 1500, transactionCount: 22 },
              { month: '2025-07', year: 2025, amount: 1600, transactionCount: 25 },
              { month: '2025-08', year: 2025, amount: 1450, transactionCount: 19 },
              { month: '2025-09', year: 2025, amount: 1300, transactionCount: 17 },
              { month: '2025-10', year: 2025, amount: 1550, transactionCount: 21 },
              { month: '2025-11', year: 2025, amount: 1700, transactionCount: 24 },
              { month: '2025-12', year: 2025, amount: 1800, transactionCount: 28 }
            ]
          },
          {
            cardId: 'card-002',
            cardName: 'Mastercard *5678',
            cardType: 'Mastercard',
            monthlySpend: [
              { month: '2025-01', year: 2025, amount: 2200, transactionCount: 25 },
              { month: '2025-02', year: 2025, amount: 2350, transactionCount: 28 },
              { month: '2025-03', year: 2025, amount: 2100, transactionCount: 22 },
              { month: '2025-04', year: 2025, amount: 2400, transactionCount: 30 },
              { month: '2025-05', year: 2025, amount: 2250, transactionCount: 26 },
              { month: '2025-06', year: 2025, amount: 2500, transactionCount: 32 },
              { month: '2025-07', year: 2025, amount: 2600, transactionCount: 35 },
              { month: '2025-08', year: 2025, amount: 2450, transactionCount: 29 },
              { month: '2025-09', year: 2025, amount: 2300, transactionCount: 27 },
              { month: '2025-10', year: 2025, amount: 2550, transactionCount: 31 },
              { month: '2025-11', year: 2025, amount: 2700, transactionCount: 34 },
              { month: '2025-12', year: 2025, amount: 2800, transactionCount: 38 }
            ]
          },
          {
            cardId: 'card-003',
            cardName: 'Amex *9012',
            cardType: 'Amex',
            monthlySpend: [
              { month: '2025-01', year: 2025, amount: 3200, transactionCount: 35 },
              { month: '2025-02', year: 2025, amount: 3350, transactionCount: 38 },
              { month: '2025-03', year: 2025, amount: 3100, transactionCount: 32 },
              { month: '2025-04', year: 2025, amount: 3400, transactionCount: 40 },
              { month: '2025-05', year: 2025, amount: 3250, transactionCount: 36 },
              { month: '2025-06', year: 2025, amount: 3500, transactionCount: 42 },
              { month: '2025-07', year: 2025, amount: 3600, transactionCount: 45 },
              { month: '2025-08', year: 2025, amount: 3450, transactionCount: 39 },
              { month: '2025-09', year: 2025, amount: 3300, transactionCount: 37 },
              { month: '2025-10', year: 2025, amount: 3550, transactionCount: 41 },
              { month: '2025-11', year: 2025, amount: 3700, transactionCount: 44 },
              { month: '2025-12', year: 2025, amount: 3800, transactionCount: 48 }
            ]
          }
        ];
        var rawData = { userId: userId, cards: cards };
        var processed = TimeSeriesProcessor.processMonthlyData(rawData);
        return {
          userId: userId,
          cards: processed.cards,
          aggregatedTrend: processed.aggregatedTrend
        };
      };
    }]);
})();