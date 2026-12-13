(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['TransactionService', 'CardApiFactory', 'TrendAnalyticsService', '$scope', '$routeParams', '$location'];
  function CardManagementController(TransactionService, CardApiFactory, TrendAnalyticsService, $scope, $routeParams, $location) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.transactions = [];
    vm.trends = [];
    vm.loading = true;
    vm.currentPage = 1;
    vm.pageSize = 50;
    vm.totalCount = 0;
    vm.searchText = '';
    vm.loadCards = function() {
      CardApiFactory.fetchUserCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          if ($routeParams.cardId) {
            vm.selectCard($routeParams.cardId);
          }
        })
        .catch(function(error) {
          vm.loading = false;
        });
    };
    vm.selectCard = function(cardId) {
      vm.loading = true;
      CardApiFactory.fetchCardById(cardId)
        .then(function(card) {
          vm.selectedCard = card;
          return TransactionService.getTransactionsByCard(cardId, vm.currentPage, vm.pageSize);
        })
        .then(function(response) {
          vm.transactions = response.transactions;
          vm.totalCount = response.totalCount;
          return TrendAnalyticsService.getMonthlyTrends(cardId);
        })
        .then(function(trends) {
          vm.trends = trends;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.loading = false;
        });
    };
    vm.goToCardDetail = function(cardId) {
      $location.path('/card-management/' + cardId);
    };
    vm.nextPage = function() {
      if (vm.currentPage * vm.pageSize < vm.totalCount) {
        vm.currentPage++;
        vm.selectCard(vm.selectedCard.cardId);
      }
    };
    vm.prevPage = function() {
      if (vm.currentPage > 1) {
        vm.currentPage--;
        vm.selectCard(vm.selectedCard.cardId);
      }
    };
    vm.loadCards();
  }
})();