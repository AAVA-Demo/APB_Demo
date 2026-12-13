(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CardDataService', 'CardAnalyticsService', 'CacheService', 'AuthService', CardManagementController]);
  function CardManagementController($scope, $routeParams, $location, CardDataService, CardAnalyticsService, CacheService, AuthService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardAnalytics = {};
    vm.totalCreditLimit = 0;
    vm.totalAvailableCredit = 0;
    vm.totalOutstanding = 0;
    vm.isLoading = false;
    vm.errorMessage = '';
    vm.selectCard = function(cardId) {
      var startTime = Date.now();
      var cachedCard = CacheService.get('card_' + cardId);
      if (cachedCard) {
        vm.selectedCard = cachedCard;
        $location.path('/cards/' + cardId);
        loadCardAnalytics(cardId);
      } else {
        vm.cards.forEach(function(card) {
          if (card.cardId === cardId) {
            vm.selectedCard = card;
            CacheService.put('card_' + cardId, card);
            $location.path('/cards/' + cardId);
            loadCardAnalytics(cardId);
          }
        });
      }
    };
    vm.backToList = function() {
      vm.selectedCard = null;
      $location.path('/cards');
    };
    function loadAllCards() {
      vm.isLoading = true;
      vm.errorMessage = '';
      AuthService.validateSession()
        .then(function() {
          var cachedCards = CacheService.get('allCards');
          if (cachedCards) {
            vm.cards = cachedCards;
            calculatePortfolioTotals();
            vm.isLoading = false;
            if ($routeParams.cardId) {
              vm.selectCard($routeParams.cardId);
            }
            return;
          }
          return CardDataService.getAllCards();
        })
        .then(function(cards) {
          if (cards) {
            vm.cards = cards;
            CacheService.put('allCards', cards);
            cards.forEach(function(card) {
              CacheService.put('card_' + card.cardId, card);
            });
            calculatePortfolioTotals();
            if ($routeParams.cardId) {
              vm.selectCard($routeParams.cardId);
            }
          }
          vm.isLoading = false;
        })
        .catch(function(error) {
          vm.errorMessage = 'Failed to load card data. Please try again.';
          vm.isLoading = false;
        });
    }
    function loadCardAnalytics(cardId) {
      CardAnalyticsService.getCardAnalysis(cardId)
        .then(function(analytics) {
          vm.cardAnalytics = analytics;
        })
        .catch(function(error) {
          vm.cardAnalytics = {};
        });
    }
    function calculatePortfolioTotals() {
      vm.totalCreditLimit = 0;
      vm.totalAvailableCredit = 0;
      vm.totalOutstanding = 0;
      vm.cards.forEach(function(card) {
        vm.totalCreditLimit += card.creditLimit || 0;
        vm.totalAvailableCredit += card.availableCredit || 0;
        vm.totalOutstanding += card.outstandingAmount || 0;
      });
    }
    function init() {
      loadAllCards();
    }
    init();
  }
})();