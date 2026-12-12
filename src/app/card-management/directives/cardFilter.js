(function() {
  'use strict';
  angular.module('creditCard.management').directive('cardFilter', function() {
    return {
      restrict: 'E',
      controller: 'CardSelectionController',
      controllerAs: 'filterVm',
      template: '<div class="card-filter"><input type="text" class="form-control" placeholder="Filter cards by name or type" ng-model="filterVm.filterText" ng-change="filterVm.applyFilter()"></div>'
    };
  });
})();