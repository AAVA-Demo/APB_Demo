(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('responsiveLayout', ['$window', function($window) {
      return {
        restrict: 'A',
        link: function(scope, element) {
          function updateLayout() {
            const width = $window.innerWidth;
            if (width < 768) {
              element.addClass('mobile-layout');
              element.removeClass('desktop-layout');
            } else {
              element.addClass('desktop-layout');
              element.removeClass('mobile-layout');
            }
          }
          angular.element($window).on('resize', updateLayout);
          updateLayout();
          scope.$on('$destroy', function() {
            angular.element($window).off('resize', updateLayout);
          });
        }
      };
    }]);
})();