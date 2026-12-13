(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', 'transactionDataService', 'categorizationService', 'visualizationService', 'notificationService', function($scope, transactionDataService, categorizationService, visualizationService, notificationService) {
      var vm = this;
      vm.loading = true;
      vm.transactions = [];
      vm.categoryData = {};
      vm.trendData = {};
      vm.selectedCategory = null;
      vm.dateRange = {start: null, end: null};
      
      vm.init = function() {
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 12);
        vm.dateRange.start = startDate;
        vm.dateRange.end = endDate;
        vm.loadAnalytics();
      };
      
      vm.loadAnalytics = function() {
        vm.loading = true;
        transactionDataService.fetchTransactions(vm.dateRange)
          .then(function(transactions) {
            vm.transactions = transactions;
            var categorized = categorizationService.categorize(transactions);
            vm.categoryData = visualizationService.prepareCategoryChartData(categorized);
            vm.trendData = visualizationService.prepareTrendChartData(categorized);
            vm.loading = false;
            $scope.$broadcast('renderCharts', {category: vm.categoryData, trend: vm.trendData});
          })
          .catch(function(error) {
            notificationService.showError('Failed to load analytics data');
            vm.loading = false;
          });
      };
      
      vm.onCategoryClick = function(category) {
        vm.selectedCategory = category;
        vm.filteredTransactions = vm.transactions.filter(function(txn) {
          return txn.category === category;
        });
      };
      
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.filteredTransactions = [];
      };
      
      vm.init();
    }]);
})();