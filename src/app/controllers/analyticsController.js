(function() {
  'use strict';
  angular.module('creditCardApp').controller('analyticsController', ['analyticsService', 'filterService', '$scope', function(analyticsService, filterService, $scope) {
    const vm = this;
    vm.categorySpend = [];
    vm.monthlyTrend = [];
    vm.selectedCategory = 'All';
    vm.loading = true;
    vm.error = null;
    vm.categories = ['All', 'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    vm.loadAnalytics = function() {
      vm.loading = true;
      analyticsService.aggregateSpendingData().then(function(data) {
        vm.categorySpend = data.categorySpend;
        vm.monthlyTrend = data.monthlyTrend;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.applyFilter = function(category) {
      vm.selectedCategory = category;
      $scope.$broadcast('filterChanged', { category: category });
    };
    vm.loadAnalytics();
  }]);
})();