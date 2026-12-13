(function() {
  'use strict';
  angular.module('creditCardApp.analytics').controller('AnalyticsController', ['$scope', 'AnalyticsDashboardService', function($scope, AnalyticsDashboardService) {
    var vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    vm.selectedCategory = null;
    vm.categoryDetails = [];
    vm.loadAnalytics = function() {
      AnalyticsDashboardService.getSpendingAnalytics().then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
      }).catch(function(error) {
        console.error('Error loading analytics:', error);
        vm.loading = false;
      });
    };
    vm.onCategoryClick = function(category) {
      vm.selectedCategory = category;
      AnalyticsDashboardService.getCategoryDetails(category).then(function(details) {
        vm.categoryDetails = details;
      });
    };
    vm.loadAnalytics();
  }]);
})();