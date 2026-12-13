(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .controller('analyticsController', ['$scope', 'transactionAnalyticsService', function($scope, transactionAnalyticsService) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.selectedCategory = null;
      function loadAnalytics() {
        transactionAnalyticsService.getSpendingInsights().then(function(data) {
          vm.categoryData = data.categoryData;
          vm.trendData = data.trendData;
          $scope.categoryData = vm.categoryData;
          $scope.trendData = vm.trendData;
          vm.loading = false;
        }).catch(function(error) {
          console.error('Error loading analytics:', error);
          vm.loading = false;
        });
      }
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        transactionAnalyticsService.recalculateForCategory(category).then(function(data) {
          vm.categoryData = data.categoryData;
          vm.trendData = data.trendData;
          $scope.categoryData = vm.categoryData;
          $scope.trendData = vm.trendData;
        });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();