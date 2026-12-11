(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
      var vm = this;
      vm.categorySpending = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategories = [];
      vm.allCategories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsService.getCategorySpending(12).then(function(data) {
          vm.categorySpending = data.categorySpending;
          vm.monthlyTrends = data.monthlyTrends;
          vm.loading = false;
          vm.renderCharts();
        }).catch(function(err) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      };
      vm.toggleCategory = function(category) {
        var idx = vm.selectedCategories.indexOf(category);
        if (idx > -1) {
          vm.selectedCategories.splice(idx, 1);
        } else {
          vm.selectedCategories.push(category);
        }
        vm.renderCharts();
      };
      vm.renderCharts = function() {
        $scope.$broadcast('updateCharts', {
          categorySpending: vm.categorySpending,
          monthlyTrends: vm.monthlyTrends,
          selectedCategories: vm.selectedCategories
        });
      };
      vm.loadAnalytics();
    }]);
})();