(function() {
  'use strict';
  angular.module('transactionManagement.module').directive('transactionFilter', [function() {
    return {
      restrict: 'E',
      scope: { filters: '=', onApply: '&' },
      template: '<div class="filter-panel"><div class="row"><div class="col-md-3"><label>Search</label><input type="text" class="form-control" ng-model="filters.searchTerm" placeholder="Merchant or description"></div><div class="col-md-3"><label>Date From</label><input type="date" class="form-control" ng-model="filters.dateFrom"></div><div class="col-md-3"><label>Date To</label><input type="date" class="form-control" ng-model="filters.dateTo"></div><div class="col-md-3"><label>Category</label><select class="form-control" ng-model="filters.category"><option value="">All</option><option value="Food & Dining">Food & Dining</option><option value="Fuel">Fuel</option><option value="Shopping">Shopping</option><option value="Travel">Travel</option><option value="Entertainment">Entertainment</option><option value="Utilities">Utilities</option><option value="Healthcare">Healthcare</option><option value="Education">Education</option><option value="Miscellaneous">Miscellaneous</option></select></div></div><div class="row" style="margin-top:10px;"><div class="col-md-12"><button class="btn btn-primary" ng-click="onApply()">Apply Filters</button></div></div></div>'
    };
  }]);
})();