angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
  var service = this;
  service.getAllCards = function() {
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.CREDIT_CARDS).then(function(response) {
      return response.data.map(function(card) {
        card.availableCredit = card.totalCreditLimit - card.outstandingAmount;
        card.utilizationPercentage = ((card.outstandingAmount / card.totalCreditLimit) * 100).toFixed(2);
        return card;
      });
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
  service.getCardById = function(cardId) {
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.CREDIT_CARDS + '/' + cardId).then(function(response) {
      var card = response.data;
      card.availableCredit = card.totalCreditLimit - card.outstandingAmount;
      card.utilizationPercentage = ((card.outstandingAmount / card.totalCreditLimit) * 100).toFixed(2);
      return card;
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
}]);