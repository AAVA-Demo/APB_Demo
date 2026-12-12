(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardItem', function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          spend: '=',
          onSelect: '&'
        },
        templateUrl: 'src/app/card-management/views/card-item.html',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            if (scope.onSelect) {
              scope.onSelect({ card: scope.card });
            }
          };
        }
      };
    });
})();