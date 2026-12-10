(function() {
  'use strict';
  angular.module('creditcard.dashboard').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><i class="glyphicon" ng-class="icon"></i> {{title}}</h3></div><div class="panel-body"><h2 class="text-center">₹{{value | number:0}}</h2></div></div>'
    };
  }]);
})();