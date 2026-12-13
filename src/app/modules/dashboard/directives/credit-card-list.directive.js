(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .directive('creditCardList', function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        templateUrl: 'src/app/modules/dashboard/views/credit-card-list.html'
      };
    });
})();