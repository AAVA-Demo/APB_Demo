(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardFilterController', ['$scope', function($scope) {
    var vm = this;
    vm.filter = { type: '', issuer: '', status: '' };
    vm.updateFilter = function() {
      $scope.$parent.vm.applyFilter(vm.filter);
    };
  }]);
})();