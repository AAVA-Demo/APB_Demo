(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@'
        },
        template: '<div class="kpi-card panel panel-default">' +
                  '<div class="panel-body">' +
                  '<h4>{{title}}</h4>' +
                  '<h2 class="kpi-value">{{value | currency:"₹":0}}</h2>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          element.addClass('col-xs-12 col-sm-6 col-md-3');
        }
      };
    }]);
})();