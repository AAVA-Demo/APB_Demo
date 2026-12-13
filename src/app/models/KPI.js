(function() {
  'use strict';
  window.KPI = class KPI {
    constructor(data) {
      this.monthlySpend = data.monthlySpend;
      this.totalCreditLimit = data.totalCreditLimit;
      this.availableCredit = data.availableCredit;
      this.outstandingAmount = data.outstandingAmount;
    }
  };
})();