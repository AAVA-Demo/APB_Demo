(function() {
  'use strict';
  angular.module('creditCardApp.analytics').controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategoryClassificationService', 'AnalyticsEngineService', function($scope, TransactionDataService, CategoryClassificationService, AnalyticsEngineService) {
    var vm = this;
    vm.analytics = null;
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    var allTransactions = [];
    function loadAnalytics() {
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      TransactionDataService.getTransactions(startDate.toISOString(), endDate.toISOString()).then(function(transactions) {
        allTransactions = CategoryClassificationService.validateCategories(transactions);
        vm.analytics = AnalyticsEngineService.aggregateData(allTransactions);
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    vm.applyFilter = function() {
      vm.analytics = AnalyticsEngineService.filterData(allTransactions, vm.selectedCategory);
    };
    vm.clearFilter = function() {
      vm.selectedCategory = null;
      vm.analytics = AnalyticsEngineService.aggregateData(allTransactions);
    };
    loadAnalytics();
  }]);
})();