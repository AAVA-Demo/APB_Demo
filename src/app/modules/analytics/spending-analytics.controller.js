(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('SpendingAnalyticsController', ['AnalyticsVisualizationService', '$scope', SpendingAnalyticsController]);
  function SpendingAnalyticsController(AnalyticsVisualizationService, $scope) {
    var vm = this;
    vm.categoryData = [];
    vm.chartData = null;
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.selectCategory = selectCategory;
    activate();
    function activate() {
      loadCategorySpending();
    }
    function loadCategorySpending() {
      vm.loading = true;
      vm.error = null;
      AnalyticsVisualizationService.getCategorySpending()
        .then(function(data) {
          vm.categoryData = data.categories;
          vm.chartData = data.chartData;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load spending analytics. Please try again.';
          vm.loading = false;
          console.error('Analytics load error:', error);
        });
    }
    function selectCategory(category) {
      vm.selectedCategory = category;
    }
  }
})();