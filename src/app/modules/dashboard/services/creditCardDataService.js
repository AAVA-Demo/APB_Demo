(function() {
  'use strict';
  angular.module('creditCardApp').service('creditCardDataService', ['apiService', '$q', function(apiService, $q) {
    this.fetchCardPortfolio = function(userId) {
      return apiService.get('/api/cards/portfolio?userId=' + (userId || 'default')).then(response => {
        return response.data.map(card => ({
          cardId: card.cardId,
          creditLimit: card.creditLimit,
          availableCredit: card.availableCredit,
          outstandingAmount: card.outstandingAmount,
          currentMonthSpend: card.currentMonthSpend
        }));
      }).catch(error => {
        console.error('Error fetching card portfolio:', error);
        return $q.reject(error);
      });
    };
  }]);
})();