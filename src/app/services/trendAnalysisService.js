(function() {
  'use strict';
  angular.module('creditCardApp').service('trendAnalysisService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.calculateTrends = function(transactions) {
      return $http.post(`${API_BASE}/analytics/trends`, transactions).then(response => response.data).catch(err => {
        console.error('Error calculating trends:', err);
        return $q.reject(err);
      });
    };
  }]);
})();