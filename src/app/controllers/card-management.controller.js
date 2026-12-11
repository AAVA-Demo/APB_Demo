angular.module('creditCardApp').controller('cardManagementController', ['$scope', 'creditCardService', 'authService', 'transactionService', '$timeout', function($scope, creditCardService, authService, transactionService, $timeout) {
  $scope.cards = [];
  $scope.activeCard = {};
  var cardChart = null;
  authService.verifyUser().then(function(user) {
    var userId = authService.getUserId();
    creditCardService.getAllCards(userId).then(function(cards) {
      $scope.cards = cards;
      if (cards.length > 0) {
        $scope.selectCard(cards[0]);
      }
    }, function(error) {
      console.error('Error loading cards:', error);
    });
  });
  $scope.selectCard = function(card) {
    var startTime = Date.now();
    $scope.activeCard = card;
    transactionService.getCardTransactions(card.cardId).then(function(transactions) {
      var categoryTotals = {};
      transactions.forEach(function(txn) {
        categoryTotals[txn.category] = (categoryTotals[txn.category] || 0) + txn.amount;
      });
      var labels = [];
      var data = [];
      for (var cat in categoryTotals) {
        labels.push(cat);
        data.push(categoryTotals[cat].toFixed(2));
      }
      $timeout(function() {
        var ctx = document.getElementById('cardSpendChart');
        if (ctx) {
          if (cardChart) cardChart.destroy();
          cardChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
              labels: labels,
              datasets: [{
                label: 'Spending by Category',
                data: data,
                backgroundColor: 'rgba(52, 152, 219, 0.6)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: {y: {beginAtZero: true}}
            }
          });
        }
        var elapsed = Date.now() - startTime;
        console.log('Card switch completed in ' + elapsed + 'ms');
      }, 100);
    });
  };
}]);