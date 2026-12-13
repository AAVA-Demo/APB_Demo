(function() {
  'use strict';
  angular.module('creditCardApp').factory('KPI', [function() {
    function KPI(data) {
      this.monthlySpend = data.monthlySpend || 0;
      this.totalCreditLimit = data.totalCreditLimit || 0;
      this.availableCredit = data.availableCredit || 0;
      this.outstandingAmount = data.outstandingAmount || 0;
    }
    return KPI;
  }]);
})();