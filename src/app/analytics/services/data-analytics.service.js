(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('DataAnalyticsService', ['$http', '$q', function($http, $q) {
      this.analyzePatterns = function(data) {
        return $q.resolve({insights: []});
      };
    }]);
})();