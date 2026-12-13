(function() {
  'use strict';
  angular.module('dashboardModule').directive('dashboardRefresh', ['$interval', function($interval) {
    return {
      restrict: 'A',
      link: function(scope, element, attrs) {
        var refreshIcon = angular.element('<span class="glyphicon glyphicon-refresh pull-right"></span>');
        element.append(refreshIcon);
        var rotation = 0;
        var rotateInterval = $interval(function() {
          rotation += 30;
          refreshIcon.css('transform', 'rotate(' + rotation + 'deg)');
        }, 100);
        scope.$on('$destroy', function() {
          $interval.cancel(rotateInterval);
        });
      }
    };
  }]);
})();