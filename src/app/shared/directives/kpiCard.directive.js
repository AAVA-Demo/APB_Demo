(function() {
  'use strict';
  angular.module('creditCardApp')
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
                  '<h2>{{value | currency:"$":0}}</h2>' +
                  '<span class="glyphicon" ng-class="icon"></span>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
        }
      };
    }]);
})();