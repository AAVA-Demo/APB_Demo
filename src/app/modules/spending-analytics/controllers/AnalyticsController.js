(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .controller('AnalyticsController', ['TransactionDataService', 'CategoryMappingFactory', 'NotificationService', '$scope', AnalyticsController]);
  function AnalyticsController(TransactionDataService, CategoryMappingFactory, NotificationService, $scope) {
    var vm = this;
    vm.categoryData = [];
    vm.trendData = [];
    vm.isLoading = true;
    vm.startDate = null;
    vm.endDate = null;
    vm.selectedCategory = null;
    vm.categories = CategoryMappingFactory.getAllCategories();
    vm.init = function() {
      var today = new Date();
      var firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      vm.startDate = firstDay.toISOString().split('T')[0];
      vm.endDate = today.toISOString().split('T')[0];
      vm.fetchAnalytics();
    };
    vm.fetchAnalytics = function() {
      vm.isLoading = true;
      TransactionDataService.getTransactions(vm.startDate, vm.endDate, vm.selectedCategory)
        .then(function(transactions) {
          vm.categoryData = CategoryMappingFactory.aggregateByCategory(transactions);
          vm.trendData = CategoryMappingFactory.aggregateByMonth(transactions);
          vm.isLoading = false;
          $scope.$broadcast('analyticsDataUpdated', {
            categoryData: vm.categoryData,
            trendData: vm.trendData
          });
        })
        .catch(function(error) {
          vm.isLoading = false;
          NotificationService.showError('Failed to load analytics data');
        });
    };
    vm.onCategorySelected = function(category) {
      vm.selectedCategory = category;
      vm.fetchAnalytics();
    };
    vm.init();
  }
})();