(function() {
  'use strict';
  angular.module('analytics.module').controller('AnalyticsDashboardController', ['AnalyticsService', 'CategorizationService', '$scope', function(AnalyticsService, CategorizationService, $scope) {
    var vm = this;
    vm.data = {};
    vm.loading = true;
    AnalyticsService.getSpendingAnalytics('user123', '2023-01', {}).then(function(data) {
      vm.data = data;
      vm.loading = false;
    });
  }]);
})();