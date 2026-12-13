(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsComputationService', [function() {
      this.computeTrends = function(transactions) {
        return [];
      };
    }]);
})();