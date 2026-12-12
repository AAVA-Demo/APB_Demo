(function() {
  'use strict';
  angular.module('creditCard.managementModule')
    .directive('cardFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          filterText: '=',
          sortBy: '=',
          onFilter: '&'
        },
        template: '<div class="filter-panel"><div class="row"><div class="col-md-6"><label>Search:</label><input type="text" class="form-control" ng-model="filterText" ng-change="onFilter()" placeholder="Search cards..."></div><div class="col-md-6"><label>Sort By:</label><select class="form-control" ng-model="sortBy" ng-change="onFilter()"><option value="cardNumber">Card Number</option><option value="cardType">Card Type</option><option value="monthlySpend">Monthly Spend</option><option value="creditLimit">Credit Limit</option></select></div></div></div>'
      };
    }]);
})();