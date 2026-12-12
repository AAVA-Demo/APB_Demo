(function() {
  'use strict';
  angular.module('creditCardApp').constant('KPI_CONFIG', {
    refreshInterval: 30000,
    icons: {
      monthlySpend: 'glyphicon-credit-card',
      totalCreditLimit: 'glyphicon-stats',
      availableCredit: 'glyphicon-ok-circle',
      outstandingAmount: 'glyphicon-warning-sign'
    }
  });
})();