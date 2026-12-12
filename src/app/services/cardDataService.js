(function() {
  'use strict';
  angular.module('creditCardApp').service('CardDataService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api/cards';
    this.getAllCards = function() {
      return $http.get(API_BASE).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getMockCards = function() {
      const mockCards = [
        {cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardName: 'Platinum Rewards', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, utilizationPercent: 25, expiryDate: '12/25', isActive: true},
        {cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardName: 'Gold Cash Back', creditLimit: 15000, availableCredit: 13200, outstandingAmount: 1800, monthlySpend: 800, utilizationPercent: 12, expiryDate: '08/26', isActive: true},
        {cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardName: 'Premium Travel', creditLimit: 20000, availableCredit: 16800, outstandingAmount: 3200, monthlySpend: 1500, utilizationPercent: 16, expiryDate: '03/27', isActive: true}
      ];
      return $q.resolve(mockCards);
    };
  }]);
})();