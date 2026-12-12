(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('TransactionDetailController', ['$scope', '$routeParams', '$location', 'TransactionService', 'CategoryService', function($scope, $routeParams, $location, TransactionService, CategoryService) {
      var vm = this;
      vm.transactionDetail = null;
      vm.loading = true;
      vm.error = null;
      function loadTransactionDetail() {
        var transactionId = $routeParams.transactionId;
        TransactionService.getTransactionById(transactionId).then(function(transaction) {
          vm.transactionDetail = transaction;
          return CategoryService.getCategories();
        }).then(function(categories) {
          var cat = categories.find(function(c) { return c.name === vm.transactionDetail.category; });
          if (cat) {
            vm.transactionDetail.categoryIcon = cat.icon;
            vm.transactionDetail.categoryColor = cat.color;
          }
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Transaction not found';
          vm.loading = false;
          $scope.$apply();
        });
      }
      vm.goBack = function() {
        $location.path('/transactions');
      };
      loadTransactionDetail();
    }]);
})();