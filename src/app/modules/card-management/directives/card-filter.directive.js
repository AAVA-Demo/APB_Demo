(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').directive('cardFilter', [function() {
    return {
      restrict: 'E',
      scope: {
        onFilter: '&',
        onSort: '&'
      },
      template: '<div class="filter-panel"><div class="row"><div class="col-md-4"><label>Filter by Issuer</label><select class="form-control" ng-model="filterIssuer" ng-change="applyFilter()"><option value="">All</option><option value="Visa">Visa</option><option value="MasterCard">MasterCard</option><option value="Amex">Amex</option></select></div><div class="col-md-4"><label>Sort By</label><select class="form-control" ng-model="sortBy" ng-change="applySort()"><option value="creditLimit">Credit Limit</option><option value="currentBalance">Balance</option><option value="monthlySpend">Monthly Spend</option></select></div><div class="col-md-4"><label>Order</label><select class="form-control" ng-model="sortOrder" ng-change="applySort()"><option value="asc">Ascending</option><option value="desc">Descending</option></select></div></div></div>',
      link: function(scope) {
        scope.filterIssuer = '';
        scope.sortBy = 'creditLimit';
        scope.sortOrder = 'desc';
        scope.applyFilter = function() {
          scope.onFilter({issuer: scope.filterIssuer});
        };
        scope.applySort = function() {
          scope.onSort({field: scope.sortBy, order: scope.sortOrder});
        };
      }
    };
  }]);
})();