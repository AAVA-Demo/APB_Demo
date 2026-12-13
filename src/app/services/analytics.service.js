(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', function($http, $q) {
      var service = this;
      var API_BASE = '/api';
      service.getSpendingAnalytics = function(filters) {
        var deferred = $q.defer();
        var params = {
          period: filters.period || '12months',
          startDate: filters.startDate,
          endDate: filters.endDate,
          cardId: filters.cardId
        };
        $http.get(API_BASE + '/analytics/spending', { params: params })
          .then(function(response) {
            var data = service.processAnalyticsData(response.data);
            deferred.resolve(data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      service.processAnalyticsData = function(rawData) {
        if (!rawData.categorySpending) return rawData;
        rawData.categorySpending = rawData.categorySpending.map(function(cat) {
          cat.percentageOfTotal = rawData.totalSpend > 0 ? (cat.amount / rawData.totalSpend * 100).toFixed(2) : 0;
          return cat;
        });
        return rawData;
      };
    }]);
})();