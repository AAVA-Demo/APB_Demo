(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .service('CardDataService', CardDataService);
  CardDataService.$inject = ['$http', '$q', 'AuthService', 'API_CONFIG'];
  function CardDataService($http, $q, AuthService, API_CONFIG) {
    this.getUserCards = function(userId) {
      var token = AuthService.getAuthToken();
      return $http.get(API_CONFIG.baseUrl + '/api/cards', {
        params: { userId: userId },
        headers: { Authorization: 'Bearer ' + token },
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getMockCards = function(userId) {
      var mockCards = [
        {
          cardId: 'card001',
          userId: userId,
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'Demo User',
          cardType: 'Visa',
          issuer: 'HDFC Bank',
          creditLimit: 150000,
          availableCredit: 95000,
          outstandingBalance: 55000,
          currentMonthSpend: 12500,
          status: 'Active',
          expiryDate: '12/25',
          lastTransactionDate: new Date('2024-01-15')
        },
        {
          cardId: 'card002',
          userId: userId,
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'Demo User',
          cardType: 'Mastercard',
          issuer: 'ICICI Bank',
          creditLimit: 200000,
          availableCredit: 150000,
          outstandingBalance: 50000,
          currentMonthSpend: 18750,
          status: 'Active',
          expiryDate: '06/26',
          lastTransactionDate: new Date('2024-01-14')
        },
        {
          cardId: 'card003',
          userId: userId,
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'Demo User',
          cardType: 'Amex',
          issuer: 'American Express',
          creditLimit: 100000,
          availableCredit: 60000,
          outstandingBalance: 40000,
          currentMonthSpend: 8980,
          status: 'Active',
          expiryDate: '03/27',
          lastTransactionDate: new Date('2024-01-13')
        },
        {
          cardId: 'card004',
          userId: userId,
          cardNumber: '**** **** **** 3456',
          cardHolderName: 'Demo User',
          cardType: 'Visa',
          issuer: 'SBI Card',
          creditLimit: 50000,
          availableCredit: 20000,
          outstandingBalance: 30000,
          currentMonthSpend: 5000,
          status: 'Active',
          expiryDate: '09/24',
          lastTransactionDate: new Date('2024-01-12')
        }
      ];
      return $q.resolve({
        userId: userId,
        cards: mockCards,
        totalCards: mockCards.length
      });
    };
  }
})();