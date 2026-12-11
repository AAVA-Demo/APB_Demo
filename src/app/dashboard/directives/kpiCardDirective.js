(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          icon: '@',
          label: '@',
          value: '='
        },
        template: '<div class="panel panel-primary"><div class="panel-body"><div class="row"><div class="col-xs-3"><i class="glyphicon" ng-class="icon" style="font-size:48px;"></i></div><div class="col-xs-9 text-right"><div class="huge">{{value | currency:"₹":0}}</div><div>{{label}}</div></div></div></div></div>'
      };
    }]);
})();