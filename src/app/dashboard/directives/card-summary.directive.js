(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('cardSummary', ['CardDataService', function(CardDataService) {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        templateUrl: 'src/app/dashboard/directives/card-summary.template.html'
      };
    }]);
})();