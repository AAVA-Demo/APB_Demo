(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('KPIWidgetController', ['$scope', 'KPICalculationService', function($scope, KPICalculationService) {
      var vm = this;
      vm.value = $scope.value;
      vm.label = $scope.label;
      vm.icon = $scope.icon;
      vm.format = $scope.format || 'currency';
      vm.getFormattedValue = function() {
        if (vm.format === 'currency') {
          return '$' + (vm.value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
        }
        return vm.value;
      };
    }]);
})();