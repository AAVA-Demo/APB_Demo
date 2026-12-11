(function() {
  'use strict';
  angular.module('dashboard.module').directive('kpiCard', KpiCardDirective);
  KpiCardDirective.$inject = [];
  function KpiCardDirective() {
    return {
      restrict: 'E',
      transclude: true,
      scope: {
        title: '@'
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h4>{{title}}</h4></div><div class="panel-body" ng-transclude></div></div>'
    };
  }
})();