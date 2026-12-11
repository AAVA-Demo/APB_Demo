(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('CategorySpendController', ['$scope', 'transactionService', 'analyticsEngineService', CategorySpendController]);
  function CategorySpendController($scope, transactionService, analyticsEngineService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.categories = [];
    vm.selectedCategory = null;
    vm.filteredTransactions = [];
    vm.selectCategory = (category) => {
      vm.selectedCategory = category;
      transactionService.getTransactions('user123', 12).then(transactions => {
        vm.filteredTransactions = transactions.filter(t => t.category === category.category);
      });
    };
    const init = () => {
      transactionService.getTransactions('user123', 12).then(transactions => {
        vm.categories = analyticsEngineService.aggregateByCategory(transactions);
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load category data.';
        vm.loading = false;
        console.error('Category load error:', err);
      });
    };
    init();
  }
})();