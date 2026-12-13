(function() {
  'use strict';
  angular.module('creditCard.analytics').controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['AnalyticsService', 'AuthService', '$scope'];
  function AnalyticsController(AnalyticsService, AuthService, $scope) {
    const vm = this;
    vm.categoryData = [];
    vm.transactions = [];
    vm.filter = {
      cardId: null,
      startDate: null,
      endDate: null,
      categories: [],
      sortBy: 'date',
      sortOrder: 'desc'
    };
    vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    vm.isLoading = false;
    vm.updateFilter = updateFilter;
    vm.sortTransactions = sortTransactions;
    vm.toggleCategory = toggleCategory;
    init();
    function init() {
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.isLoading = true;
      const userId = AuthService.getUserId();
      AnalyticsService.getCategorySpending(vm.filter).then(function(data) {
        vm.categoryData = data.categorySpending;
        vm.transactions = data.transactions;
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(error) {
        console.error('Error loading analytics:', error);
        vm.isLoading = false;
        $scope.$apply();
      });
    }
    function updateFilter() {
      loadAnalytics();
    }
    function sortTransactions(field) {
      if (vm.filter.sortBy === field) {
        vm.filter.sortOrder = vm.filter.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        vm.filter.sortBy = field;
        vm.filter.sortOrder = 'desc';
      }
      vm.transactions = sortArray(vm.transactions, field, vm.filter.sortOrder);
    }
    function toggleCategory(category) {
      const idx = vm.filter.categories.indexOf(category);
      if (idx > -1) {
        vm.filter.categories.splice(idx, 1);
      } else {
        vm.filter.categories.push(category);
      }
      updateFilter();
    }
    function sortArray(arr, field, order) {
      return arr.sort(function(a, b) {
        let aVal = a[field];
        let bVal = b[field];
        if (field === 'date') {
          aVal = new Date(aVal).getTime();
          bVal = new Date(bVal).getTime();
        }
        if (order === 'asc') {
          return aVal > bVal ? 1 : -1;
        } else {
          return aVal < bVal ? 1 : -1;
        }
      });
    }
  }
})();