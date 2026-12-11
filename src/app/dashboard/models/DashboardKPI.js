(function() {
  'use strict';
  angular.module('creditCardApp').factory('DashboardKPI', [function() {
    function DashboardKPI(data) {
      this.userId = data.userId || '';
      this.monthlySpend = data.monthlySpend || 0;
      this.totalCreditLimit = data.totalCreditLimit || 0;
      this.availableCredit = data.availableCredit || 0;
      this.outstandingAmount = data.outstandingAmount || 0;
      this.lastUpdated = data.lastUpdated ? new Date(data.lastUpdated) : new Date();
      this.cardCount = data.cardCount || 0;
    }
    DashboardKPI.prototype.getUtilizationRate = function() {
      if (this.totalCreditLimit === 0) return 0;
      return ((this.totalCreditLimit - this.availableCredit) / this.totalCreditLimit * 100).toFixed(2);
    };
    return DashboardKPI;
  }]);
})();