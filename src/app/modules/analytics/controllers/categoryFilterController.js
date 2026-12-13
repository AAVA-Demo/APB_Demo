(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .controller('categoryFilterController', ['$scope', 'transactionAnalyticsService', function($scope, transactionAnalyticsService) {
      const vm = this;
      vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      vm.selectedCategory = null;
      vm.selectCategory = function(category) {
        vm.selectedCategory = category;
        $scope.$parent.vm.filterByCategory(category);
      };
      vm.clearSelection = function() {
        vm.selectedCategory = null;
        $scope.$parent.vm.clearFilter();
      };
    }]);
})();