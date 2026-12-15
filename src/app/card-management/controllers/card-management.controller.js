(function() {
  'use strict';
  angular.module('cardManagement').controller('CardManagementController', ['CardManagementService', 'AuthService', '$scope', function(CardManagementService, AuthService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.filterCriteria = '';
    vm.isLoading = true;
    vm.error = null;
    vm.showCardDetails = function(card) {
      vm.selectedCard = card;
      angular.element('#cardDetailsModal').modal('show');
    };
    vm.closeModal = function() {
      vm.selectedCard = null;
      angular.element('#cardDetailsModal').modal('hide');
    };
    function init() {
      AuthService.validateSession().then(function(session) {
        return CardManagementService.getAllCards(session.userId);
      }).then(function(cards) {
        vm.cards = cards;
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load card data';
        vm.isLoading = false;
        $scope.$apply();
      });
    }
    init();
  }]);
})();