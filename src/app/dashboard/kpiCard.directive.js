(function() {
  'use strict';
  angular.module('creditCardDashboard').directive('kpiCard', function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '@',
        icon: '@'
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon glyphicon-{{icon}}"></span> {{title}}</h3></div><div class="panel-body"><h2 class="text-center">{{value}}</h2></div></div>'
    };
  });
})();