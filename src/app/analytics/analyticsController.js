(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('analyticsController', ['$scope', 'analyticsService', 'aggregationFactory', function($scope, analyticsService, aggregationFactory) {
      const vm = this;
      vm.aggregatedData = {
        monthlyTrends: [],
        cardWiseSpend: [],
        categoryWiseSpend: []
      };
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        startDate: '',
        endDate: ''
      };
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        const filters = {};
        if (vm.filters.startDate) filters.startDate = vm.filters.startDate;
        if (vm.filters.endDate) filters.endDate = vm.filters.endDate;
        analyticsService.getTransactions(filters).then(function(transactions) {
          vm.aggregatedData = aggregationFactory.aggregateByMonthCardCategory(transactions);
          vm.loading = false;
          $scope.$broadcast('analyticsDataLoaded', vm.aggregatedData);
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      }
      loadAnalytics();
      vm.applyFilters = function() {
        loadAnalytics();
      };
      vm.clearFilters = function() {
        vm.filters = {
          startDate: '',
          endDate: ''
        };
        loadAnalytics();
      };
    }]);
})();