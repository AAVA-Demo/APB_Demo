(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('dashboardKpi', dashboardKpi);
  function dashboardKpi() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><i class="glyphicon" ng-class="icon"></i> {{title}}</h3></div><div class="panel-body"><h2>{{value | currency}}</h2></div></div>'
    };
  }
})();