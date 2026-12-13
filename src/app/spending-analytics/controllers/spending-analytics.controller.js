(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .controller('SpendingAnalyticsController', SpendingAnalyticsController);
  SpendingAnalyticsController.$inject = ['AnalyticsService', '$scope'];
  function SpendingAnalyticsController(AnalyticsService, $scope) {
    var vm = this;
    vm.analyticsViewModel = {
      categorySpending: [],
      monthlyTrends: [],
      selectedPeriod: null,
      selectedCategory: null
    };
    vm.onCategorySelect = onCategorySelect;
    activate();
    function activate() {
      AnalyticsService.getSpendingAnalytics('user123', {}).then(function(analytics) {
        vm.analyticsViewModel.categorySpending = analytics.categorySpending;
        vm.analyticsViewModel.monthlyTrends = analytics.monthlyTrends;
      }).catch(function(error) {
        console.error('Error loading analytics:', error);
      });
    }
    function onCategorySelect(category) {
      vm.analyticsViewModel.selectedCategory = category;
    }
  }
})();