(function() {
  'use strict';
  angular.module('transactionModule').directive('transactionDetail', [function() {
    return {
      restrict: 'E',
      scope: {
        transaction: '='
      },
      templateUrl: 'src/app/modules/transaction/views/transaction-detail-directive.html'
    };
  }]);
})();