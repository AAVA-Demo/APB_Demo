(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('cardManagementController', ['$scope', '$routeParams', '$filter', 'userProfileService', 'cardInfoService', 'spendAnalysisService',
      function($scope, $routeParams, $filter, userProfileService, cardInfoService, spendAnalysisService) {
        var vm = this;
        vm.cards = [];
        vm.selectedCard = null;
        vm.monthlyTrends = [];
        vm.loading = true;
        vm.error = null;
        vm.filterCriteria = {
          cardType: '',
          status: '',
          minSpend: null,
          maxSpend: null
        };
        vm.selectCard = selectCard;
        vm.applyFilter = applyFilter;
        vm.clearFilter = clearFilter;
        init();
        function init() {
          if ($routeParams.cardId) {
            loadCardDetail($routeParams.cardId);
          } else {
            loadAllCards();
          }
        }
        function loadAllCards() {
          vm.loading = true;
          userProfileService.getUserCards().then(function(cards) {
            vm.cards = cards;
            cards.forEach(function(card) {
              spendAnalysisService.getMonthlyTrends(card.cardId).then(function(trends) {
                card.trends = trends;
              });
            });
            vm.loading = false;
          }).catch(function(err) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          });
        }
        function loadCardDetail(cardId) {
          vm.loading = true;
          cardInfoService.getCardDetails(cardId).then(function(card) {
            vm.selectedCard = card;
            return spendAnalysisService.getMonthlyTrends(cardId);
          }).then(function(trends) {
            vm.monthlyTrends = trends;
            vm.loading = false;
          }).catch(function(err) {
            vm.error = 'Failed to load card details';
            vm.loading = false;
          });
        }
        function selectCard(card) {
          window.location.href = '#/cards/' + card.cardId;
        }
        function applyFilter() {
          vm.filteredCards = $filter('filter')(vm.cards, function(card) {
            var match = true;
            if (vm.filterCriteria.cardType && card.cardType !== vm.filterCriteria.cardType) {
              match = false;
            }
            if (vm.filterCriteria.status && card.status !== vm.filterCriteria.status) {
              match = false;
            }
            if (vm.filterCriteria.minSpend && card.monthlySpend < vm.filterCriteria.minSpend) {
              match = false;
            }
            if (vm.filterCriteria.maxSpend && card.monthlySpend > vm.filterCriteria.maxSpend) {
              match = false;
            }
            return match;
          });
        }
        function clearFilter() {
          vm.filterCriteria = {
            cardType: '',
            status: '',
            minSpend: null,
            maxSpend: null
          };
          vm.filteredCards = vm.cards;
        }
        $scope.$watch('vm.cards', function() {
          vm.filteredCards = vm.cards;
        });
      }
    ]);
})();