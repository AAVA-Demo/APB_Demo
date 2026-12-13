angular.module('creditCardApp.cardManagement')
  .controller('CardManagementController', ['$scope', 'CardService', 'UserProfileService', 'TransactionService', function($scope, CardService, UserProfileService, TransactionService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardTransactions = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      CardService.setSelectedCard(card.cardId)
        .then(function(transactions) {
          vm.cardTransactions = transactions;
          calculateSpendBreakdown();
        })
        .catch(function(error) {
          vm.error = 'Failed to load card transactions.';
        });
    };
    function calculateSpendBreakdown() {
      var breakdown = {};
      vm.cardTransactions.forEach(function(txn) {
        if (!breakdown[txn.category]) {
          breakdown[txn.category] = 0;
        }
        breakdown[txn.category] += txn.amount;
      });
      vm.spendBreakdown = Object.keys(breakdown).map(function(cat) {
        return { category: cat, amount: breakdown[cat] };
      });
    }
    function init() {
      UserProfileService.getUserProfile()
        .then(function(profile) {
          return CardService.fetchUserCards(profile.cardIds);
        })
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          if (cards.length > 0) {
            vm.selectCard(cards[0]);
          }
        })
        .catch(function(error) {
          vm.error = 'Failed to load cards. Please try again.';
          vm.loading = false;
        });
    }
    init();
  }]);