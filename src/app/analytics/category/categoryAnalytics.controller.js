(function() {
  'use strict';
  angular.module('analytics.categoryModule')
    .controller('CategoryAnalyticsController', ['CategoryAnalyticsService', '$scope', '$filter', function(CategoryAnalyticsService, $scope, $filter) {
      const vm = this;
      vm.categoryData = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.filterCriteria = {};
      function loadCategoryData() {
        CategoryAnalyticsService.getCategorySpending(vm.filterCriteria).then(function(data) {
          vm.categoryData = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load category data';
          vm.loading = false;
        });
      }
      function loadMonthlyTrends() {
        CategoryAnalyticsService.getMonthlyTrends().then(function(data) {
          vm.monthlyTrends = data;
        });
      }
      vm.updateFilter = function(filterCriteria) {
        vm.filterCriteria = filterCriteria;
        vm.loading = true;
        loadCategoryData();
      };
      loadCategoryData();
      loadMonthlyTrends();
    }]);
})();