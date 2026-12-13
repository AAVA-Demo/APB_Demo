(function() {
  'use strict';
  angular.module('cardManagementModule')
    .directive('creditCard', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        templateUrl: 'src/app/modules/card-management/views/credit-card-template.html',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.onSelect({card: scope.card});
          };
        }
      };
    }]);
})();