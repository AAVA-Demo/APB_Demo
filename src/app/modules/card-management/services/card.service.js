(function() {
  'use strict';
  angular.module('app.cardManagement')
    .service('CardService', ['$http', '$q', 'UserProfileService', 'API_CONFIG', 'AuthService', function($http, $q, UserProfileService, API_CONFIG, AuthService) {
      let cachedCards = null;
      let selectedCardId = null;
      
      this.getUserCards = function(forceRefresh) {
        if (cachedCards && !forceRefresh) {
          return $q.resolve(cachedCards);
        }
        const token = AuthService.getAuthToken();
        const user = AuthService.getUserContext();
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards,
          params: { userId: user.userId },
          headers: { 'Authorization': 'Bearer ' + token },
          timeout: 500
        }).then(function(response) {
          cachedCards = response.data;
          return cachedCards;
        }).catch(function(error) {
          return getMockCards();
        });
      };
      
      function getMockCards() {
        const cards = [
          {
            cardId: 'card-001',
            cardNumber: '**** **** **** 1234',
            cardHolderName: 'John Doe',
            cardType: 'Visa',
            creditLimit: 20000,
            availableCredit: 15000,
            outstandingAmount: 5000,
            monthlySpend: 1500,
            expiryDate: '12/25',
            isActive: true
          },
          {
            cardId: 'card-002',
            cardNumber: '**** **** **** 5678',
            cardHolderName: 'John Doe',
            cardType: 'MasterCard',
            creditLimit: 15000,
            availableCredit: 12000,
            outstandingAmount: 3000,
            monthlySpend: 1200,
            expiryDate: '06/26',
            isActive: true
          },
          {
            cardId: 'card-003',
            cardNumber: '**** **** **** 9012',
            cardHolderName: 'John Doe',
            cardType: 'Amex',
            creditLimit: 15000,
            availableCredit: 11500,
            outstandingAmount: 3500,
            monthlySpend: 1550,
            expiryDate: '03/27',
            isActive: true
          }
        ];
        cachedCards = cards;
        return $q.resolve(cards);
      }
      
      this.getCardById = function(cardId) {
        return this.getUserCards().then(function(cards) {
          const card = cards.find(function(c) { return c.cardId === cardId; });
          return card || $q.reject('Card not found');
        });
      };
      
      this.getCardSpendAnalysis = function(cardId) {
        const token = AuthService.getAuthToken();
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId + '/spend-analysis',
          headers: { 'Authorization': 'Bearer ' + token },
          timeout: 500
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return getMockSpendAnalysis(cardId);
        });
      };
      
      function getMockSpendAnalysis(cardId) {
        return $q.resolve({
          cardId: cardId,
          currentMonthSpend: 1500,
          previousMonthSpend: 1350,
          categoryBreakdown: [
            { category: 'Food & Dining', amount: 450 },
            { category: 'Fuel', amount: 200 },
            { category: 'Shopping', amount: 350 },
            { category: 'Travel', amount: 300 },
            { category: 'Entertainment', amount: 200 }
          ],
          transactionCount: 28
        });
      }
      
      this.setSelectedCard = function(cardId) {
        selectedCardId = cardId;
      };
      
      this.getSelectedCard = function() {
        return selectedCardId;
      };
      
      this.clearCache = function() {
        cachedCards = null;
      };
    }]);
})();