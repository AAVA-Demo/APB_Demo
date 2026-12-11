(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsEngineService', function($scope, $filter, AnalyticsEngineService) {
      var vm = this;
      vm.analyticsData = {
        monthlyTrends: [],
        categoryBreakdown: [],
        transactions: []
      };
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        startDate: new Date(new Date().setFullYear(new Date().getFullYear() - 1)),
        endDate: new Date(),
        category: null
      };
      vm.categories = [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ];
      vm.applyFilter = function() {
        loadAnalytics();
      };
      vm.clearFilter = function() {
        vm.filters.category = null;
        loadAnalytics();
      };
      function loadAnalytics() {
        vm.loading = true;
        var params = {
          startDate: $filter('date')(vm.filters.startDate, 'yyyy-MM-dd'),
          endDate: $filter('date')(vm.filters.endDate, 'yyyy-MM-dd')
        };
        if (vm.filters.category) {
          params.category = vm.filters.category;
        }
        AnalyticsEngineService.getAnalyticsData(params)
          .then(function(data) {
            vm.analyticsData = data;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      loadAnalytics();
    }]);
})();