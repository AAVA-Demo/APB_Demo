(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardManagementService', function($scope, $location, CardManagementService) {
      const vm = this;
      vm.portfolio = {};
      vm.loading = true;
      vm.error = null;
      vm.searchTerm = '';
      vm.init = function() {
        CardManagementService.getAllCards().then(function(data) {
          vm.portfolio = data;
          $scope.cards = data.cards;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
      };
      vm.selectCard = function(cardId) {
        $location.path('/cards/' + cardId);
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