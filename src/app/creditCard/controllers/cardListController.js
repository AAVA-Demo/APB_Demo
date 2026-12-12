(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('CardListController', ['$scope', 'CardManagementService', function($scope, CardManagementService) {
      const vm = this;
      vm.cards = [];
      vm.isLoading = false;
      vm.errorMessage = '';
      vm.loadCards = function() {
        vm.isLoading = true;
        vm.errorMessage = '';
        CardManagementService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.errorMessage = 'Failed to load credit cards. Please try again.';
            vm.isLoading = false;
            console.error('Card load error:', error);
          });
      };
      vm.refreshCards = function() {
        CardManagementService.invalidateCache();
        vm.loadCards();
      };
      vm.getStatusClass = function(status) {
        const statusMap = {
          'Active': 'status-active',
          'Inactive': 'status-inactive',
          'Blocked': 'status-blocked'
        };
        return statusMap[status] || '';
      };
      vm.loadCards();
    }]);
})();