(function() {
  'use strict';
  angular.module('creditCardApp.creditCards')
    .controller('CardDetailController', ['$routeParams', 'authService', 'cardManagementService', function($routeParams, authService, cardManagementService) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.error = null;
      vm.cardId = $routeParams.cardId;
      function init() {
        authService.validateSession().then(function(session) {
          vm.userId = session.userId;
          loadCardDetail();
        }).catch(function(error) {
          vm.error = 'Session validation failed';
          vm.loading = false;
        });
      }
      function loadCardDetail() {
        cardManagementService.getCardById(vm.cardId, vm.userId).then(function(card) {
          vm.card = card;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      }
      init();
    }]);
})();