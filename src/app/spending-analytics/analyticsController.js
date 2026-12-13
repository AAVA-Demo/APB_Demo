(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .controller('AnalyticsController', ['analyticsService', 'creditCardService', function(analyticsService, creditCardService) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;

      function init() {
        loadAnalytics();
      }

      function loadAnalytics() {
        analyticsService.getSpendingAnalytics()
          .then(function(analytics) {
            vm.analytics = analytics;
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Failed to load analytics', error);
            vm.loading = false;
          });
      }

      init();
    }]);
})();