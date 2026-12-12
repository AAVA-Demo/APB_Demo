(function() {
  'use strict';
  angular.module('creditCardModule', []).service('CardManagementService', ['$http', 'CardAggregationFactory', function($http, CardAggregationFactory) {
    var selectedCard = null;
    this.getAllCards = function() {
      return CardAggregationFactory.getAllCards();
    };
    this.getCardById = function(cardId) {
      return CardAggregationFactory.getCardById(cardId);
    };
    this.setSelectedCard = function(card) {
      selectedCard = card;
    };
    this.getSelectedCard = function() {
      return selectedCard;
    };
  }]);
})();