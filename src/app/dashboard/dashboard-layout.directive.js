(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('dashboardLayout', ['$window', function($window) {
      return {
        restrict: 'A',
        link: function(scope, element) {
          function adjustLayout() {
            var width = $window.innerWidth;
            if (width < 768) {
              element.addClass('mobile-layout');
            } else {
              element.removeClass('mobile-layout');
            }
          }
          adjustLayout();
          angular.element($window).on('resize', adjustLayout);
          scope.$on('$destroy', function() {
            angular.element($window).off('resize', adjustLayout);
          });
        }
      };
    }]);
})();