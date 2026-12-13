(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'CATEGORY_CONSTANTS', function($scope, AnalyticsService, CATEGORY_CONSTANTS) {
      var vm = this;
      vm.categoryData = [];
      vm.filteredData = [];
      vm.selectedCategories = [];
      vm.allCategories = CATEGORY_CONSTANTS;
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        AnalyticsService.getCategoryWiseSpending()
          .then(function(data) {
            vm.categoryData = data;
            vm.filteredData = data;
            $scope.categoryData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      };
      vm.filterByCategory = function(categories) {
        if (!categories || categories.length === 0) {
          vm.filteredData = vm.categoryData;
        } else {
          vm.filteredData = vm.categoryData.filter(function(item) {
            return categories.indexOf(item.category) !== -1;
          });
        }
        $scope.categoryData = vm.filteredData;
      };
      $scope.$watch('vm.selectedCategories', function(newVal) {
        vm.filterByCategory(newVal);
      }, true);
      vm.init();
    }]);
})();