(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionProcessingService', ['DashboardApiService', function(DashboardApiService) {
    var self = this;
    self.getMonthlySpend = function() {
      return DashboardApiService.fetchKPIs().then(function(data) {
        return data.monthlySpend;
      });
    };
  }]);
})();