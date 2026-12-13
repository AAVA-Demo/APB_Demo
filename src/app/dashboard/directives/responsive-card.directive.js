(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('responsiveCard', responsiveCard);
  responsiveCard.$inject = ['$window'];
  function responsiveCard($window) {
    return {
      restrict: 'A',
      link: function(scope, element, attrs) {
        var w = angular.element($window);
        function adjustLayout() {
          var width = w.width();
          if (width < 768) {
            element.addClass('mobile-view');
          } else {
            element.removeClass('mobile-view');
          }
        }
        w.bind('resize', function() {
          scope.$apply(adjustLayout);
        });
        adjustLayout();
      }
    };
  }
})();