(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').directive('responsiveLayout', ['$window', function($window) {
    return {
      restrict: 'A',
      link: function(scope, element, attrs) {
        const applyLayout = function() {
          const width = $window.innerWidth;
          if (width < 768) {
            element.addClass('mobile-layout');
            element.removeClass('desktop-layout');
          } else {
            element.addClass('desktop-layout');
            element.removeClass('mobile-layout');
          }
        };
        applyLayout();
        angular.element($window).on('resize', function() {
          scope.$apply(applyLayout);
        });
      }
    };
  }]);
})();