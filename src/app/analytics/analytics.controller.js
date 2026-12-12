(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['AnalyticsService', 'CategoryFactory', '$scope', function(AnalyticsService, CategoryFactory, $scope) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.categories = CategoryFactory.getCategories();
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        AnalyticsService.getSpendingAnalytics({}).then(function(data) {
          vm.analyticsData = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      }
      loadAnalytics();
    }]);
})();