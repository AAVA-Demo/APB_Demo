(function() {
  'use strict';
  angular.module('cardManagement.module')
    .directive('cardFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          filterCriteria: '=',
          onApply: '&',
          onClear: '&'
        },
        template: `
          <div class="card-filter-panel">
            <h4>Filter Cards</h4>
            <div class="form-inline">
              <div class="form-group">
                <label>Status:</label>
                <select class="form-control" ng-model="filterCriteria.status">
                  <option value="">All</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Blocked">Blocked</option>
                </select>
              </div>
              <div class="form-group">
                <label>Card Type:</label>
                <select class="form-control" ng-model="filterCriteria.cardType">
                  <option value="">All</option>
                  <option value="Visa">Visa</option>
                  <option value="MasterCard">MasterCard</option>
                  <option value="Amex">Amex</option>
                </select>
              </div>
              <button class="btn btn-primary" ng-click="onApply()">Apply</button>
              <button class="btn btn-default" ng-click="onClear()">Clear</button>
            </div>
          </div>
        `
      };
    }]);
})();