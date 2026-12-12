(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardRepositoryService', CardRepositoryService);
  CardRepositoryService.$inject = ['$http', '$interval', 'API_CONFIG'];
  function CardRepositoryService($http, $interval, API_CONFIG) {
    var self = this;
    var refreshInterval = null;
    self.getCardsByIds = function(cardIds) {
      var ids = cardIds.join(',');
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '?ids=' + ids)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching cards:', error);
          return self.getMockCards(cardIds);
        });
    };
    self.getCardById = function(cardId) {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching card:', error);
          return self.getMockCards([cardId])[0];
        });
    };
    self.startAutoRefresh = function(callback, intervalMs) {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
      refreshInterval = $interval(callback, intervalMs || 3000);
      return refreshInterval;
    };
    self.stopAutoRefresh = function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
    self.getMockCards = function(cardIds) {
      var mockData = [
        {cardId: 'card1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', balance: 2500, creditLimit: 10000, availableCredit: 7500, status: 'active', expiryDate: '12/25', lastUpdated: new Date(), monthlySpend: 1200, outstandingAmount: 2500},
        {cardId: 'card2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', balance: 1800, creditLimit: 8000, availableCredit: 6200, status: 'active', expiryDate: '06/26', lastUpdated: new Date(), monthlySpend: 900, outstandingAmount: 1800},
        {cardId: 'card3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', balance: 3200, creditLimit: 15000, availableCredit: 11800, status: 'active', expiryDate: '03/27', lastUpdated: new Date(), monthlySpend: 1500, outstandingAmount: 3200},
        {cardId: 'card4', cardNumber: '**** **** **** 3456', cardHolderName: 'John Doe', cardType: 'Visa', balance: 500, creditLimit: 5000, availableCredit: 4500, status: 'active', expiryDate: '09/24', lastUpdated: new Date(), monthlySpend: 300, outstandingAmount: 500},
        {cardId: 'card5', cardNumber: '**** **** **** 7890', cardHolderName: 'John Doe', cardType: 'MasterCard', balance: 0, creditLimit: 12000, availableCredit: 12000, status: 'inactive', expiryDate: '11/28', lastUpdated: new Date(), monthlySpend: 0, outstandingAmount: 0}
      ];
      return mockData.filter(function(card) {
        return cardIds.indexOf(card.cardId) !== -1;
      });
    };
  }
})();