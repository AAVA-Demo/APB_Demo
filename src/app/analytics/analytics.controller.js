(function() {
  'use strict';
  angular.module('creditCardApp').controller('AnalyticsController', ['TransactionAggregationService', 'CategoryClassifier', '$scope', function(TransactionAggregationService, CategoryClassifier, $scope) {
    var vm = this;
    vm.chartData = null;
    vm.loading = true;
    vm.error = null;
    vm.categories = CategoryClassifier.getCategories();
    vm.filter = {
      startDate: new Date(new Date().getFullYear(), 0, 1),
      endDate: new Date(),
      selectedCategories: [],
      cardIds: []
    };
    vm.loadAnalytics = function() {
      vm.loading = true;
      TransactionAggregationService.getAggregatedData(vm.filter).then(function(data) {
        vm.chartData = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    };
    vm.applyFilter = function() {
      vm.loadAnalytics();
    };
    vm.loadAnalytics();
  }]);
})();