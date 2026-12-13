(function() {
  'use strict';
  angular.module('transactionManagement')
    .directive('transactionList', function() {
      return {
        restrict: 'E',
        scope: {
          transactions: '=',
          onSelect: '&'
        },
        templateUrl: 'src/app/modules/transactions/views/transaction-list-template.html'
      };
    });
})();