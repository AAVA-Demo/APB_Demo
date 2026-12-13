(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('CategorySpendingController', ['$scope', 'AnalyticsService', 'CategorizationService', function($scope, AnalyticsService, CategorizationService) {
      const vm = this;
      vm.categoryData = [];
      vm.categories = CategorizationService.getCategories();
      vm.loading = true;
      vm.error = null;
      function loadCategorySpending() {
        vm.loading = true;
        AnalyticsService.getCategorySpending()
          .then(function(data) {
            vm.categoryData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load category spending data';
            vm.loading = false;
          });
      }
      loadCategorySpending();
    }]);
})();