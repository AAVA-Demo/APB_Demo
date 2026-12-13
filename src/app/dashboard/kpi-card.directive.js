(function() {
  'use strict';
  angular.module('app.dashboard').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="kpi-card">' +
                '  <div class="icon"><i class="fa {{data.icon}}"></i></div>' +
                '  <h3>{{data.title}}</h3>' +
                '  <div class="value">{{data.value | currency:"$":0}}</div>' +
                '</div>'
    };
  }]);
})();