(function() {
  'use strict';
  angular.module('dashboardModule').directive('creditCardList', ['DashboardService', function(DashboardService) {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      templateUrl: 'src/app/modules/dashboard/views/credit-card-list.html',
      link: function(scope) {
        scope.maskCardNumber = function(cardNumber) {
          if (!cardNumber) return '';
          return cardNumber;
        };
      }
    };
  }]);
})();