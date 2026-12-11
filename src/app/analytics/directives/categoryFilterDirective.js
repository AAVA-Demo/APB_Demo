(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('categoryFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          dateRange: '=',
          onApply: '&'
        },
        template: '<div class="panel panel-default"><div class="panel-heading">Date Range Filter</div><div class="panel-body"><form class="form-horizontal"><div class="form-group"><label class="col-sm-3 control-label">Start Date</label><div class="col-sm-9"><input type="date" class="form-control" ng-model="dateRange.startDate"></div></div><div class="form-group"><label class="col-sm-3 control-label">End Date</label><div class="col-sm-9"><input type="date" class="form-control" ng-model="dateRange.endDate"></div></div><div class="form-group"><div class="col-sm-offset-3 col-sm-9"><button type="button" class="btn btn-primary" ng-click="onApply()">Apply</button></div></div></form></div></div>'
      };
    }]);
})();