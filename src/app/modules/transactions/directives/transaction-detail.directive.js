(function() {
  'use strict';
  angular.module('transactionManagement')
    .directive('transactionDetail', function() {
      return {
        restrict: 'E',
        scope: {
          transaction: '='
        },
        templateUrl: 'src/app/modules/transactions/views/transaction-detail-template.html'
      };
    });
})();