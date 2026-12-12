(function() {
  'use strict';
  angular.module('app.dashboard').directive('kpiDisplay', ['$compile', function($compile) {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="kpi-card"><div class="kpi-icon"><i class="{{icon}}"></i></div><div class="kpi-content"><h4>{{title}}</h4><h2>{{value | currency}}</h2></div></div>'
    };
  }]);
})();