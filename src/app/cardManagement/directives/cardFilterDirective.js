(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          filterCriteria: '=',
          onApply: '&',
          onClear: '&'
        },
        template: '<div class="panel panel-default"><div class="panel-heading">Filter Cards</div><div class="panel-body"><form class="form-horizontal"><div class="form-group"><label class="col-sm-3 control-label">Card Type</label><div class="col-sm-9"><select class="form-control" ng-model="filterCriteria.cardType"><option value="">All</option><option value="Visa">Visa</option><option value="MasterCard">MasterCard</option><option value="Amex">Amex</option></select></div></div><div class="form-group"><label class="col-sm-3 control-label">Status</label><div class="col-sm-9"><select class="form-control" ng-model="filterCriteria.status"><option value="">All</option><option value="active">Active</option><option value="blocked">Blocked</option><option value="expired">Expired</option></select></div></div><div class="form-group"><label class="col-sm-3 control-label">Min Spend</label><div class="col-sm-9"><input type="number" class="form-control" ng-model="filterCriteria.minSpend" placeholder="Minimum spend"></div></div><div class="form-group"><label class="col-sm-3 control-label">Max Spend</label><div class="col-sm-9"><input type="number" class="form-control" ng-model="filterCriteria.maxSpend" placeholder="Maximum spend"></div></div><div class="form-group"><div class="col-sm-offset-3 col-sm-9"><button type="button" class="btn btn-primary" ng-click="onApply()">Apply</button> <button type="button" class="btn btn-default" ng-click="onClear()">Clear</button></div></div></form></div></div>'
      };
    }]);
})();