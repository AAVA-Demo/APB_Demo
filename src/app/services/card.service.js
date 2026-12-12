angular.module('creditCardApp').service('CardService', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
  var service = this;
  var CardResource = $resource(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.CREDIT_CARDS + '/:cardId', {cardId: '@cardId'}, {
    query: {method: 'GET', isArray: true},
    get: {method: 'GET'}
  });
  service.getAllCards = function() {
    return CardResource.query().$promise;
  };
  service.getCardById = function(cardId) {
    return CardResource.get({cardId: cardId}).$promise;
  };
}]);