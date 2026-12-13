(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['authService', 'analyticsDashboardService', function(authService, analyticsDashboardService) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
        endDate: new Date()
      };
      vm.refreshAnalytics = refreshAnalytics;
      function init() {
        authService.validateSession().then(function(session) {
          vm.userId = session.userId;
          loadAnalytics();
        }).catch(function(error) {
          vm.error = 'Session validation failed';
          vm.loading = false;
        });
      }
      function loadAnalytics() {
        vm.loading = true;
        analyticsDashboardService.getAnalytics(vm.userId, vm.dateRange).then(function(data) {
          vm.analyticsData = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      }
      function refreshAnalytics() {
        loadAnalytics();
      }
      init();
    }]);
})();