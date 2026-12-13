(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('kpiCard', function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          trend: '@',
          icon: '@'
        },
        template: '<div class="panel panel-default kpi-card">' +
                  '<div class="panel-body">' +
                  '<h4>{{title}}</h4>' +
                  '<h2>{{value | currency}}</h2>' +
                  '<span ng-if="trend" class="trend-{{trend}}">{{trend}}</span>' +
                  '</div>' +
                  '</div>'
      };
    });
})();