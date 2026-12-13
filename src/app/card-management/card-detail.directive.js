(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        templateUrl: 'src/app/card-management/card-detail.html',
        link: function(scope) {
          scope.formatCurrency = function(value) {
            return '$' + (value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
          };
          scope.getUtilizationPercentage = function() {
            if (!scope.card || !scope.card.creditLimit) return 0;
            const used = scope.card.creditLimit - scope.card.availableCredit;
            return ((used / scope.card.creditLimit) * 100).toFixed(1);
          };
        }
      };
    }]);
})();