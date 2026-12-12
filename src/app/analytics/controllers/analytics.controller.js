(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$q', '$filter', 'AnalyticsService', function($scope, $q, $filter, AnalyticsService) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.cardData = [];
      vm.loading = true;
      vm.dateRange = {
        start: null,
        end: null
      };
      vm.init = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        const startTime = Date.now();
        $q.all([
          AnalyticsService.getCategorySpending(vm.dateRange),
          AnalyticsService.getMonthlyTrends(vm.dateRange),
          AnalyticsService.getCardWiseSpending(vm.dateRange)
        ]).then(function(results) {
          vm.categoryData = results[0];
          vm.trendData = results[1];
          vm.cardData = results[2];
          vm.loading = false;
          const loadTime = Date.now() - startTime;
          console.log('Analytics loaded in ' + loadTime + 'ms');
          $scope.$apply();
        }).catch(function(error) {
          console.error('Error loading analytics:', error);
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.applyDateFilter = function() {
        vm.loadAnalytics();
      };
      vm.clearDateFilter = function() {
        vm.dateRange = { start: null, end: null };
        vm.loadAnalytics();
      };
      vm.init();
    }]);
})();