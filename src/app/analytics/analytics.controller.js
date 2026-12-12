(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['$scope', 'AnalyticsService', 'TransactionFactory', function($scope, AnalyticsService, TransactionFactory) {
    const vm = this;
    vm.categoryData = [];
    vm.selectedCategory = null;
    vm.categoryTransactions = [];
    vm.loading = true;
    vm.allTransactions = [];
    vm.selectCategory = function(category) {
      vm.selectedCategory = category;
      vm.categoryTransactions = vm.allTransactions.filter(txn => txn.category === category.category || (!txn.category && category.category === 'Miscellaneous'));
    };
    AnalyticsService.getCategorySpending().then(data => {
      vm.categoryData = data;
      vm.loading = false;
    }).catch(err => {
      vm.loading = false;
      vm.error = 'Failed to load analytics data';
    });
    TransactionFactory.getTransactions().then(txns => {
      vm.allTransactions = txns;
    });
  }]);
})();