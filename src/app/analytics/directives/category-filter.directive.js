(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('categoryFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          dateRange: '=',
          onApply: '&'
        },
        template: '<div class="panel panel-default">' +
                  '  <div class="panel-body">' +
                  '    <form class="form-inline">' +
                  '      <div class="form-group">' +
                  '        <label>From:</label>' +
                  '        <input type="date" class="form-control" ng-model="dateRange.start">' +
                  '      </div>' +
                  '      <div class="form-group">' +
                  '        <label>To:</label>' +
                  '        <input type="date" class="form-control" ng-model="dateRange.end">' +
                  '      </div>' +
                  '      <button type="button" class="btn btn-primary" ng-click="apply()">Apply Filter</button>' +
                  '      <button type="button" class="btn btn-default" ng-click="clear()">Clear</button>' +
                  '    </form>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.apply = function() {
            scope.onApply();
          };
          scope.clear = function() {
            scope.dateRange.start = null;
            scope.dateRange.end = null;
            scope.onApply();
          };
        }
      };
    }]);
})();