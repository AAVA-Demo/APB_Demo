(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailsController', ['$scope', '$routeParams', 'CardService', 'CardAnalyticsService', function($scope, $routeParams, CardService, CardAnalyticsService) {
      var vm = this;
      vm.card = null;
      vm.spendTrends = [];
      vm.loading = true;
      vm.error = null;
      
      function init() {
        var cardId = $routeParams.cardId;
        loadCardDetails(cardId);
      }
      
      function loadCardDetails(cardId) {
        CardService.getCardById(cardId).then(function(card) {
          vm.card = card;
          return CardAnalyticsService.getCardSpendTrends(cardId, 6);
        }).then(function(trends) {
          vm.spendTrends = trends;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      }
      
      init();
    }]);