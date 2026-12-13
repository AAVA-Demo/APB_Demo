(function() {
  'use strict';
  angular.module('multiCardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'AuthService', 'CardResource', 'TransactionService', 'CardAnalyticsFactory', function($scope, $routeParams, $location, AuthService, CardResource, TransactionService, CardAnalyticsFactory) {
      var vm = this;
      vm.cards = [];
      vm.cardDetail = null;
      vm.analytics = null;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      vm.currentUser = AuthService.getCurrentUser();
      function loadCards() {
        vm.loading = true;
        CardResource.query({userId: vm.currentUser.userId}).$promise
          .then(function(cards) {
            if (cards && cards.length > 0) {
              vm.cards = cards;
            } else {
              vm.cards = getMockCards();
            }
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            console.warn('API call failed, using mock data:', error);
            vm.cards = getMockCards();
            vm.loading = false;
          });
      }
      function loadCardDetail(cardId) {
        vm.loading = true;
        CardResource.get({cardId: cardId}).$promise
          .then(function(card) {
            vm.cardDetail = card;
            return TransactionService.getCardTransactions(cardId);
          })
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.analytics = CardAnalyticsFactory.analyzeCardSpend(transactions);
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            console.warn('API call failed, using mock data:', error);
            var mockCard = getMockCards().find(function(c) { return c.cardId === cardId; });
            if (mockCard) {
              vm.cardDetail = mockCard;
              vm.transactions = getMockTransactions(cardId);
              vm.analytics = CardAnalyticsFactory.analyzeCardSpend(vm.transactions);
            }
            vm.loading = false;
          });
      }
      function getMockCards() {
        return [
          {
            cardId: 'card001',
            userId: vm.currentUser.userId,
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            cardHolderName: 'John Doe',
            expiryDate: '12/25',
            creditLimit: 50000,
            currentBalance: 15000,
            availableCredit: 35000,
            lastTransactionDate: new Date()
          },
          {
            cardId: 'card002',
            userId: vm.currentUser.userId,
            cardNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            cardHolderName: 'John Doe',
            expiryDate: '06/26',
            creditLimit: 30000,
            currentBalance: 8000,
            availableCredit: 22000,
            lastTransactionDate: new Date()
          },
          {
            cardId: 'card003',
            userId: vm.currentUser.userId,
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            cardHolderName: 'John Doe',
            expiryDate: '03/27',
            creditLimit: 75000,
            currentBalance: 25000,
            availableCredit: 50000,
            lastTransactionDate: new Date()
          }
        ];
      }
      function getMockTransactions(cardId) {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var transactions = [];
        for (var i = 0; i < 30; i++) {
          var date = new Date();
          date.setDate(date.getDate() - i);
          transactions.push({
            transactionId: 'tx' + cardId + '_' + i,
            cardId: cardId,
            amount: Math.floor(Math.random() * 3000) + 100,
            category: categories[Math.floor(Math.random() * categories.length)],
            description: 'Transaction ' + i,
            transactionDate: date,
            merchantName: 'Merchant ' + i
          });
        }
        return transactions;
      }
      vm.navigateToDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.refresh = function() {
        if ($routeParams.cardId) {
          loadCardDetail($routeParams.cardId);
        } else {
          loadCards();
        }
      };
      if ($routeParams.cardId) {
        loadCardDetail($routeParams.cardId);
      } else {
        loadCards();
      }
    }]);
  CardManagementController.$inject = ['$scope', '$routeParams', '$location', 'AuthService', 'CardResource', 'TransactionService', 'CardAnalyticsFactory'];
})();