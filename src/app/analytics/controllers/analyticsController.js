(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('analyticsController', ['$scope', '$filter', 'transactionDataService', 'analyticsProcessingService',
      function($scope, $filter, transactionDataService, analyticsProcessingService) {
        var vm = this;
        vm.categoryData = [];
        vm.transactions = [];
        vm.filteredTransactions = [];
        vm.selectedCategory = null;
        vm.loading = true;
        vm.error = null;
        vm.dateRange = {
          startDate: null,
          endDate: null
        };
        vm.onCategorySelect = onCategorySelect;
        vm.applyDateFilter = applyDateFilter;
        init();
        function init() {
          var endDate = new Date();
          var startDate = new Date();
          startDate.setDate(startDate.getDate() - 30);
          vm.dateRange.startDate = startDate.toISOString().split('T')[0];
          vm.dateRange.endDate = endDate.toISOString().split('T')[0];
          loadAnalytics();
        }
        function loadAnalytics() {
          vm.loading = true;
          transactionDataService.getTransactions(vm.dateRange.startDate, vm.dateRange.endDate).then(function(transactions) {
            vm.transactions = transactions;
            vm.filteredTransactions = transactions;
            vm.categoryData = analyticsProcessingService.aggregateByCategory(transactions);
            vm.loading = false;
          }).catch(function(err) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
        }
        function onCategorySelect(category) {
          vm.selectedCategory = category;
          if (category) {
            vm.filteredTransactions = $filter('filter')(vm.transactions, {category: category});
          } else {
            vm.filteredTransactions = vm.transactions;
          }
        }
        function applyDateFilter() {
          loadAnalytics();
        }
      }
    ]);
})();