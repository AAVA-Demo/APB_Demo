(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'VisualizationService', function($scope, VisualizationService) {
      var vm = this;
      vm.monthlyTrends = [];
      vm.categorySpending = [];
      vm.loading = true;
      vm.error = null;
      VisualizationService.getSpendingAnalytics()
        .then(function(analytics) {
          vm.monthlyTrends = analytics.monthlyTrends;
          vm.categorySpending = analytics.categorySpending;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
    }]);
})();