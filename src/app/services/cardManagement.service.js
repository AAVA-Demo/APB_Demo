(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['$http', 'AuthFactory', function($http, AuthFactory) {
    this.getAllCards = function() {
      const token = AuthFactory.getAuthToken();
      return $http.get('/api/cards', {headers: {Authorization: 'Bearer ' + token}}).then(res => res.data).catch(() => [
        {cardId: 'c1', cardNumber: '****1234', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000},
        {cardId: 'c2', cardNumber: '****5678', cardType: 'Mastercard', creditLimit: 30000, currentBalance: 10000, availableCredit: 20000}
      ]);
    };
    this.compareCards = function(cards) {
      return {
        cards: cards,
        comparisonMetrics: {
          totalLimit: cards.reduce((sum, c) => sum + c.creditLimit, 0),
          totalBalance: cards.reduce((sum, c) => sum + c.currentBalance, 0),
          totalAvailable: cards.reduce((sum, c) => sum + c.availableCredit, 0)
        }
      };
    };
  }]);
})();