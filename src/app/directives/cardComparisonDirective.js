(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardComparisonDirective', [function() {
    return {
      restrict: 'E',
      scope: {
        selectedCards: '='
      },
      templateUrl: 'src/app/views/card-comparison-template.html',
      link: function(scope, element, attrs) {
        scope.$watch('selectedCards', function(newVal) {
          scope.hasCards = newVal && newVal.length > 0;
        }, true);
      }
    };
  }]);
})();