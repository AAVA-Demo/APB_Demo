(function() {
  'use strict';
  angular.module('creditCardApp').controller('AnalyticsController', ['AggregationService', 'CategorizationService', '$scope', function(AggregationService, CategorizationService, $scope) {
    const vm = this;
    vm.spendingData = null;
    vm.loading = true;
    vm.error = null;
    vm.categories = CategorizationService.getCategories();
    vm.filters = {
      startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
      endDate: new Date(),
      cardIds: [],
      categories: []
    };
    vm.loadAnalytics = function() {
      vm.loading = true;
      vm.error = null;
      const filters = {
        startDate: vm.filters.startDate.toISOString().split('T')[0],
        endDate: vm.filters.endDate.toISOString().split('T')[0],
        cardIds: vm.filters.cardIds,
        categories: vm.filters.categories
      };
      AggregationService.getAggregatedSpending(filters).then(function(data) {
        vm.spendingData = data;
        vm.loading = false;
        $scope.$broadcast('updateCharts', data);
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    };
    vm.loadAnalytics();
  }]);
  AnalyticsController.$inject = ['AggregationService', 'CategorizationService', '$scope'];
})();