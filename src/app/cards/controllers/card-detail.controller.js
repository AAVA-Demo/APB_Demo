(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardDetailController', ['$scope', '$stateParams', 'CardService', 'cardData', function($scope, $stateParams, CardService, cardData) {
    var vm = this;
    vm.card = cardData;
    vm.utilizationRate = ((vm.card.currentBalance / vm.card.creditLimit) * 100).toFixed(2);
    vm.getUtilizationClass = function() {
      if (vm.utilizationRate < 30) return 'text-success';
      if (vm.utilizationRate < 70) return 'text-warning';
      return 'text-danger';
    };
  }]);
})();