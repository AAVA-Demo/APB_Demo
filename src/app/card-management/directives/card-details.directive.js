(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardDetails', ['CardRepositoryService', 'TransactionService', function(CardRepositoryService, TransactionService) {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        templateUrl: 'src/app/card-management/directives/card-details.template.html'
      };
    }]);
})();