(function() {
  'use strict';
  angular.module('transactionModule')
    .directive('transactionLink', ['$location', function($location) {
      return {
        restrict: 'E',
        scope: {
          cardId: '@'
        },
        template: '<a ng-click="navigateToTransactions()">View Transactions</a>',
        link: function(scope, element, attrs) {
          scope.navigateToTransactions = function() {
            $location.path('/transactions');
            if (scope.cardId) {
              $location.search('cardId', scope.cardId);
            }
          };
        }
      };
    }]);
})();