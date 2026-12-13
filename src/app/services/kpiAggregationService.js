(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KPIAggregationService', [function() {
      this.calculateAvailableCredit = function(totalLimit, outstanding) {
        return totalLimit - outstanding;
      };
    }]);
})();