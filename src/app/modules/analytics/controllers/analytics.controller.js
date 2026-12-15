(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsApiService', 'CategoryFilterService', function($scope, AnalyticsApiService, CategoryFilterService) {
      var vm = this;
      vm.categoryData = null;
      vm.selectedCategory = null;
      vm.loading = true;
      vm.userId = 'user123';
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0]
      };
      vm.init = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsApiService.getCategorySpending(vm.userId, vm.dateRange).then(function(data) {
          vm.categoryData = data;
          vm.loading = false;
        }).catch(function(error) {
          console.error('Failed to load analytics:', error);
          vm.loading = false;
        });
      };
      vm.drilldownCategory = function(categoryId) {
        if (!vm.categoryData || !vm.categoryData.categories) return;
        vm.selectedCategory = vm.categoryData.categories.find(function(cat) {
          return cat.categoryId === categoryId;
        });
      };
      vm.clearDrilldown = function() {
        vm.selectedCategory = null;
      };
      vm.updateDateRange = function(startDate, endDate) {
        vm.dateRange = { startDate: startDate, endDate: endDate };
        CategoryFilterService.setDateRange(startDate, endDate);
        vm.loadAnalytics();
      };
      vm.init();
    }]);
})();