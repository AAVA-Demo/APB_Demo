(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$location', 'CardManagementService', function($scope, $location, CardManagementService) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCard = null;
      function loadCards() {
        vm.loading = true;
        CardManagementService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          vm.error = null;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
      }
      loadCards();
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.getStatusClass = function(status) {
        var statusMap = {
          'Active': 'status-active',
          'Blocked': 'status-blocked',
          'Expired': 'status-expired'
        };
        return statusMap[status] || '';
      };
      vm.formatCurrency = function(amount) {
        return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
    }]);
})();