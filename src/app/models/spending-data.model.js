(function() {
  'use strict';
  angular.module('creditCardApp').factory('SpendingData', [function() {
    class SpendingData {
      constructor(data) {
        this.month = data.month || '';
        this.totalSpend = data.totalSpend || 0;
        this.categoryBreakdown = data.categoryBreakdown || {};
      }
    }
    return SpendingData;
  }]);
})();