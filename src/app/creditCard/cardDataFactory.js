(function() {
  'use strict';
  angular.module('creditCardModule').factory('CardDataFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    return {
      fetchCards: function(cardIds) {
        var params = cardIds && cardIds.length > 0 ? '?ids=' + cardIds.join(',') : '';
        return $http({
          method: 'GET',
          url: '/api/cards' + params,
          headers: AuthService.getAuthHeaders()
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          if (error.status === -1 || error.status === 404) {
            return [
              {cardId: 'C001', cardType: 'Visa Platinum', cardNumber: '**** **** **** 1234', creditLimit: 50000, currentBalance: 15000, cardHolderName: 'John Doe', expiryDate: '12/25', monthlySpend: 8500},
              {cardId: 'C002', cardType: 'MasterCard Gold', cardNumber: '**** **** **** 5678', creditLimit: 100000, currentBalance: 35000, cardHolderName: 'John Doe', expiryDate: '06/26', monthlySpend: 12000},
              {cardId: 'C003', cardType: 'Amex Blue', cardNumber: '**** **** **** 9012', creditLimit: 75000, currentBalance: 20000, cardHolderName: 'John Doe', expiryDate: '03/27', monthlySpend: 9500},
              {cardId: 'C004', cardType: 'Visa Signature', cardNumber: '**** **** **** 3456', creditLimit: 150000, currentBalance: 45000, cardHolderName: 'John Doe', expiryDate: '09/25', monthlySpend: 15000},
              {cardId: 'C005', cardType: 'MasterCard Titanium', cardNumber: '**** **** **** 7890', creditLimit: 200000, currentBalance: 60000, cardHolderName: 'John Doe', expiryDate: '11/26', monthlySpend: 18000}
            ];
          }
          return $q.reject(error);
        });
      }
    };
  }]);
})();