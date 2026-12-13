(function() {
  'use strict';
  angular.module('creditCard.transactions').directive('transactionFilter', ['FilterService', function(FilterService) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onFilterChange: '&'
      },
      template: '<div class="filter-panel">' +
        '<h4>Filter Transactions</h4>' +
        '<div class="row">' +
        '<div class="col-sm-4">' +
        '<label>Search</label>' +
        '<input type="text" class="form-control" ng-model="filterService.filterState.searchText" ng-change="onChange()" placeholder="Merchant or description">' +
        '</div>' +
        '<div class="col-sm-4">' +
        '<label>Card</label>' +
        '<select class="form-control" ng-model="selectedCard" ng-change="onCardChange()">' +
        '<option value="">All Cards</option>' +
        '<option ng-repeat="card in cards" value="{{card.id}}">{{card.cardName || card.cardType}}</option>' +
        '</select>' +
        '</div>' +
        '<div class="col-sm-4">' +
        '<label>Category</label>' +
        '<select class="form-control" ng-model="selectedCategory" ng-change="onCategoryChange()">' +
        '<option value="">All Categories</option>' +
        '<option value="Food & Dining">Food & Dining</option>' +
        '<option value="Fuel">Fuel</option>' +
        '<option value="Shopping">Shopping</option>' +
        '<option value="Travel">Travel</option>' +
        '<option value="Entertainment">Entertainment</option>' +
        '<option value="Utilities">Utilities</option>' +
        '<option value="Healthcare">Healthcare</option>' +
        '<option value="Education">Education</option>' +
        '<option value="Miscellaneous">Miscellaneous</option>' +
        '</select>' +
        '</div>' +
        '</div>' +
        '<div class="row" style="margin-top: 15px;">' +
        '<div class="col-sm-3">' +
        '<label>Start Date</label>' +
        '<input type="date" class="form-control" ng-model="filterService.filterState.dateRange.startDate" ng-change="onChange()">' +
        '</div>' +
        '<div class="col-sm-3">' +
        '<label>End Date</label>' +
        '<input type="date" class="form-control" ng-model="filterService.filterState.dateRange.endDate" ng-change="onChange()">' +
        '</div>' +
        '<div class="col-sm-3">' +
        '<label>Min Amount</label>' +
        '<input type="number" class="form-control" ng-model="filterService.filterState.amountRange.min" ng-change="onChange()" placeholder="0.00">' +
        '</div>' +
        '<div class="col-sm-3">' +
        '<label>Max Amount</label>' +
        '<input type="number" class="form-control" ng-model="filterService.filterState.amountRange.max" ng-change="onChange()" placeholder="0.00">' +
        '</div>' +
        '</div>' +
        '</div>',
      link: function(scope) {
        scope.filterService = FilterService;
        scope.selectedCard = '';
        scope.selectedCategory = '';
        scope.onChange = function() {
          scope.onFilterChange();
        };
        scope.onCardChange = function() {
          if (scope.selectedCard) {
            FilterService.filterState.cardIds = [scope.selectedCard];
          } else {
            FilterService.filterState.cardIds = [];
          }
          scope.onChange();
        };
        scope.onCategoryChange = function() {
          if (scope.selectedCategory) {
            FilterService.filterState.categories = [scope.selectedCategory];
          } else {
            FilterService.filterState.categories = [];
          }
          scope.onChange();
        };
      }
    };
  }]);
})();