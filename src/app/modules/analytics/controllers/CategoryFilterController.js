(function() {
  'use strict';
  angular.module('analyticsModule').controller('CategoryFilterController', ['$scope', function($scope) {
    var vm = this;
    vm.selectedCategory = null;
    vm.applyFilter = function(category) {
      vm.selectedCategory = category;
      $scope.$parent.vm.filterByCategory(category);
    };
  }]);
})();