(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').service('CardManagementService', ['AuthService', 'CardRepositoryFactory', 'CardComparisonService', '$q', function(AuthService, CardRepositoryFactory, CardComparisonService, $q) {
    var self = this;
    self.getUserCards = function() {
      return AuthService.validateToken().then(function() {
        var userId = AuthService.getUserId();
        return CardRepositoryFactory.fetchUserCards(userId);
      }).then(function(cards) {
        return CardComparisonService.enrichWithMetrics(cards);
      }).catch(function() {
        return CardRepositoryFactory.getMockCards().then(function(cards) {
          return CardComparisonService.enrichWithMetrics(cards);
        });
      });
    };
  }]);
})();