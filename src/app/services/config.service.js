(function() {
  'use strict';
  angular.module('fraudAlertApp').service('ConfigService', ['$http', '$q', function($http, $q) {
    var baseUrl = '/api/config';
    var cachedThresholds = null;
    this.getThresholds = function() {
      if (cachedThresholds) {
        return $q.resolve(cachedThresholds);
      }
      return $http.get(baseUrl + '/thresholds').then(function(response) {
        cachedThresholds = response.data;
        return cachedThresholds;
      }).catch(function() {
        return {low: 25, medium: 50, high: 75};
      });
    };
    this.updateThresholds = function(thresholds) {
      return $http.put(baseUrl + '/thresholds', thresholds).then(function(response) {
        cachedThresholds = response.data;
        return cachedThresholds;
      });
    };
  }]);
})();