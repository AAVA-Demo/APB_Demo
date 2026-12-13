(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('creditCardDataService', ['$http', '$q', 'API_CONFIG', 'authService', function($http, $q, API_CONFIG, authService) {
      var cache = {};
      this.getAllCardsSummary = function(userId) {
        if (cache[userId]) {
          return $q.resolve(cache[userId]);
        }
        var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cardsSummary.replace(':userId', userId);
        return $http.get(url).then(function(response) {
          var mockData = [
            {cardId: 'c1', cardName: 'Visa Platinum', creditLimit: 50000, availableCredit: 35000, currentBalance: 15000, outstandingAmount: 15000},
            {cardId: 'c2', cardName: 'MasterCard Gold', creditLimit: 30000, availableCredit: 22000, currentBalance: 8000, outstandingAmount: 8000},
            {cardId: 'c3', cardName: 'Amex Blue', creditLimit: 40000, availableCredit: 30000, currentBalance: 10000, outstandingAmount: 10000}
          ];
          cache[userId] = mockData;
          return mockData;
        }).catch(function(error) {
          console.error('Failed to fetch card summaries:', error);
          var mockData = [
            {cardId: 'c1', cardName: 'Visa Platinum', creditLimit: 50000, availableCredit: 35000, currentBalance: 15000, outstandingAmount: 15000},
            {cardId: 'c2', cardName: 'MasterCard Gold', creditLimit: 30000, availableCredit: 22000, currentBalance: 8000, outstandingAmount: 8000}
          ];
          return mockData;
        });
      };
    }]);
})();