(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', 'AuthService', function($scope, $filter, AnalyticsService, AuthService) {
      const vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedView = 'category';
      vm.months = 12;
      vm.loadAnalytics = function() {
        vm.loading = true;
        const userId = AuthService.getUserId();
        AnalyticsService.getSpendingAnalytics(userId, vm.months)
          .then(function(data) {
            vm.analyticsData = data;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
            console.error('Analytics load error:', err);
          });
      };
      vm.switchView = function(view) {
        vm.selectedView = view;
      };
      vm.applyFilter = function(months) {
        vm.months = months;
        vm.loadAnalytics();
      };
      vm.loadAnalytics();
    }]);
})();