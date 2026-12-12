(function() {
  'use strict';
  angular.module('spendingAnalytics').controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['AnalyticsProcessingService', 'TransactionStoreFactory'];
  function AnalyticsController(AnalyticsProcessingService, TransactionStoreFactory) {
    var vm = this;
    vm.analytics = {};
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      vm.loading = true;
      TransactionStoreFactory.getTransactions()
        .then(function(transactions) {
          vm.analytics = AnalyticsProcessingService.processAnalytics(transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics loading error:', error);
        });
    };
    vm.init();
  }
})();