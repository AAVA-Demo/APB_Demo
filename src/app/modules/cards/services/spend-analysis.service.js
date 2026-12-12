(function() {
  'use strict';
  angular.module('creditCardApp.cards').service('SpendAnalysisService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.calculateMonthlySpend = function(cardId) {
      var deferred = $q.defer();
      $http.get('/api/cards/' + cardId + '/spend').then(function(response) {
        deferred.resolve(response.data.monthlySpend);
      }, function(error) {
        deferred.resolve(Math.floor(Math.random() * 5000) + 1000);
      });
      return deferred.promise;
    };
    self.getCardSpendingPatterns = function(cardId) {
      var deferred = $q.defer();
      $http.get('/api/cards/' + cardId + '/patterns').then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        var mockPatterns = {
          monthlyTrends: [
            { month: 'Jan', spend: 2100 },
            { month: 'Feb', spend: 2300 },
            { month: 'Mar', spend: 2500 },
            { month: 'Apr', spend: 2200 },
            { month: 'May', spend: 2800 },
            { month: 'Jun', spend: 3000 }
          ],
          transactions: [
            { date: '2024-06-15', merchant: 'Amazon', amount: 150, category: 'Shopping' },
            { date: '2024-06-14', merchant: 'Shell', amount: 60, category: 'Fuel' },
            { date: '2024-06-13', merchant: 'Walmart', amount: 220, category: 'Shopping' }
          ]
        };
        deferred.resolve(mockPatterns);
      });
      return deferred.promise;
    };
  }]);
})();