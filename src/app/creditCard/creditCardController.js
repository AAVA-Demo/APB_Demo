(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('CreditCardController', ['$scope', '$routeParams', 'DashboardService', 'CreditCardDataService', 'AuthService', function($scope, $routeParams, DashboardService, CreditCardDataService, AuthService) {
      const vm = this;
      vm.overview = {};
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      function init() {
        AuthService.authenticate().then(function(auth) {
          const userId = auth.userId;
          if ($routeParams.cardId) {
            loadCardDetails($routeParams.cardId);
          } else {
            loadOverview(userId);
          }
        }).catch(function(err) {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      }
      function loadOverview(userId) {
        DashboardService.getDashboardOverview(userId).then(function(data) {
          vm.overview = data;
          $scope.overview = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load dashboard';
          vm.loading = false;
        });
      }
      function loadCardDetails(cardId) {
        CreditCardDataService.getCardById(cardId).then(function(card) {
          vm.selectedCard = card;
          $scope.selectedCard = card;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Card not found';
          vm.loading = false;
        });
      }
      vm.viewCardDetails = function(cardId) {
        window.location.href = '#/card-details/' + cardId;
      };
      init();
    }]);
})();