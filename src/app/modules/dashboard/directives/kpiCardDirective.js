(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        currency: '@',
        icon: '@'
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><i class="glyphicon" ng-class="icon"></i> {{title}}</h3></div><div class="panel-body"><h2>{{currency}}{{value | number:2}}</h2></div></div>'
    };
  }]);
})();