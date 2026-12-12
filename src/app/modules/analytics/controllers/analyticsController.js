(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('analyticsController', ['$scope', '$filter', 'authService', 'transactionDataFactory', 'categoryClassificationService', 'analyticsProcessingService', 'trendAnalysisService', function($scope, $filter, authService, transactionDataFactory, categoryClassificationService, analyticsProcessingService, trendAnalysisService) {
      var vm = this;
      vm.loading = true;
      vm.analyticsSummary = null;
      vm.trendInsights = null;
      vm.filterCriteria = {category: '', startDate: null, endDate: null};
      vm.init = function() {
        var userId = authService.getUserId();
        transactionDataFactory.fetchTransactions(userId, null)
          .then(function(transactions) {
            var classified = categoryClassificationService.classifyTransactions(transactions);
            vm.analyticsSummary = analyticsProcessingService.aggregateByCategoryAndMonth(classified);
            vm.trendInsights = trendAnalysisService.calculateTrends(vm.analyticsSummary.monthlyTrends);
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function() {
            vm.loading = false;
            vm.error = 'Failed to load analytics data';
            $scope.$apply();
          });
      };
      vm.applyFilter = function() {
        var userId = authService.getUserId();
        vm.loading = true;
        transactionDataFactory.fetchTransactions(userId, null)
          .then(function(transactions) {
            var filtered = transactions.filter(function(txn) {
              var categoryMatch = !vm.filterCriteria.category || txn.category === vm.filterCriteria.category;
              return categoryMatch;
            });
            var classified = categoryClassificationService.classifyTransactions(filtered);
            vm.analyticsSummary = analyticsProcessingService.aggregateByCategoryAndMonth(classified);
            vm.trendInsights = trendAnalysisService.calculateTrends(vm.analyticsSummary.monthlyTrends);
            vm.loading = false;
            $scope.$apply();
          });
      };
      vm.init();
    }]);
})();