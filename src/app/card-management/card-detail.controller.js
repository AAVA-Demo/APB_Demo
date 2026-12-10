(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CardManagementService', function($scope, $routeParams, $location, CardManagementService) {
      const vm = this;
      vm.card = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        const cardId = $routeParams.cardId;
        CardManagementService.getCardDetails(cardId).then(function(data) {
          vm.card = data;
          $scope.card = data;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      };
      vm.goBack = function() {
        $location.path('/cards');
      };
      vm.formatCurrency = function(amount) {
        return '₹' + (amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      };
      vm.getUtilizationClass = function(percent) {
        if (percent >= 80) return 'danger';
        if (percent >= 50) return 'warning';
        return 'success';
      };
      vm.init();
    }]);
})();