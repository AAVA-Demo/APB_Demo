(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .directive('transactionFilter', ['searchFilterService', function(searchFilterService) {
      return {
        restrict: 'E',
        scope: {
          criteria: '=',
          onApply: '&',
          onClear: '&',
          categories: '='
        },
        template: '<div class="filter-panel">' +
                  '  <h4>Filter Transactions</h4>' +
                  '  <div class="row">' +
                  '    <div class="col-md-3">' +
                  '      <label>Start Date</label>' +
                  '      <input type="date" class="form-control" ng-model="criteria.startDate">' +
                  '    </div>' +
                  '    <div class="col-md-3">' +
                  '      <label>End Date</label>' +
                  '      <input type="date" class="form-control" ng-model="criteria.endDate">' +
                  '    </div>' +
                  '    <div class="col-md-3">' +
                  '      <label>Min Amount</label>' +
                  '      <input type="number" class="form-control" ng-model="criteria.minAmount" placeholder="0">' +
                  '    </div>' +
                  '    <div class="col-md-3">' +
                  '      <label>Max Amount</label>' +
                  '      <input type="number" class="form-control" ng-model="criteria.maxAmount" placeholder="10000">' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top: 15px;">' +
                  '    <div class="col-md-6">' +
                  '      <label>Search (Merchant/Description)</label>' +
                  '      <input type="text" class="form-control" ng-model="criteria.searchText" placeholder="Search...">' +
                  '    </div>' +
                  '    <div class="col-md-6">' +
                  '      <label>Category</label>' +
                  '      <select class="form-control" ng-model="selectedCategory" ng-change="addCategory()">' +
                  '        <option value="">Select Category</option>' +
                  '        <option ng-repeat="cat in categories" value="{{cat}}">{{cat}}</option>' +
                  '      </select>' +
                  '      <div ng-if="criteria.categories.length > 0" style="margin-top: 5px;">' +
                  '        <span ng-repeat="cat in criteria.categories" class="label label-info" style="margin-right: 5px;">' +
                  '          {{cat}} <a href="" ng-click="removeCategory(cat)" style="color: white;">×</a>' +
                  '        </span>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top: 15px;">' +
                  '    <div class="col-md-12">' +
                  '      <button class="btn btn-primary" ng-click="onApply()">Apply Filter</button>' +
                  '      <button class="btn btn-default" ng-click="onClear()" style="margin-left: 10px;">Clear Filter</button>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope) {
          scope.selectedCategory = '';
          scope.addCategory = function() {
            if (scope.selectedCategory && scope.criteria.categories.indexOf(scope.selectedCategory) === -1) {
              scope.criteria.categories.push(scope.selectedCategory);
              scope.selectedCategory = '';
              scope.onApply();
            }
          };
          scope.removeCategory = function(cat) {
            var index = scope.criteria.categories.indexOf(cat);
            if (index !== -1) {
              scope.criteria.categories.splice(index, 1);
              scope.onApply();
            }
          };
        }
      };
    }]);
})();