(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardDetailController', ['$routeParams', 'CardAggregationFactory', 'CardAnalyticsService', function($routeParams, CardAggregationFactory, CardAnalyticsService) {
    var vm = this;
    vm.card = {};
    vm.analytics = null;
    vm.loading = true;
    var cardId = $routeParams.cardId;
    CardAggregationFactory.getCardById(cardId).then(function(card) {
      vm.card = card;
      return CardAnalyticsService.getCardAnalytics(cardId);
    }).then(function(analytics) {
      vm.analytics = analytics;
      vm.loading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load card details';
      vm.loading = false;
    });
  }]);
})();