(function() {
  'use strict';
  angular.module('creditCardApp').service('CardAnalyticsService', ['$http', '$q', function($http, $q) {
    var service = this;
    var mockAnalytics = {
      'C001': {spendBreakdown: {'Food & Dining': 5000, 'Fuel': 3000, 'Shopping': 4230.50, 'Travel': 2000, 'Entertainment': 1000}, utilizationTrend: [18, 20, 22, 23]},
      'C002': {spendBreakdown: {'Food & Dining': 6000, 'Fuel': 4000, 'Shopping': 5000, 'Travel': 2500, 'Utilities': 500}, utilizationTrend: [30, 31, 33, 33]},
      'C003': {spendBreakdown: {'Food & Dining': 4000, 'Shopping': 3000, 'Entertainment': 2000, 'Healthcare': 2000, 'Education': 1000}, utilizationTrend: [28, 30, 32, 33]}
    };
    service.getCardSpendAnalysis = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        try {
          if (mockAnalytics[cardId]) {
            deferred.resolve(mockAnalytics[cardId]);
          } else {
            deferred.reject('Analytics not found');
          }
        } catch (error) {
          deferred.reject(error);
        }
      }, 200);
      return deferred.promise;
    };
  }]);
})();