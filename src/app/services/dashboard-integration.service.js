(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardIntegrationService', ['$rootScope', DashboardIntegrationService]);
  function DashboardIntegrationService($rootScope) {
    var self = this;
    self.formatKPIData = function(data) {
      return {
        monthlySpend: self.formatCurrency(data.monthlySpend),
        totalCreditLimit: self.formatCurrency(data.totalCreditLimit),
        availableCredit: self.formatCurrency(data.availableCredit),
        outstandingAmount: self.formatCurrency(data.outstandingAmount),
        lastUpdated: new Date(data.lastUpdated)
      };
    };
    self.formatCurrency = function(amount) {
      return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    };
    self.broadcastDataUpdate = function(eventName, data) {
      $rootScope.$broadcast(eventName, data);
    };
  }
})();