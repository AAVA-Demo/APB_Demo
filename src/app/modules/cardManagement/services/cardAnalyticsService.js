(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('cardAnalyticsService', ['$http', '$q', 'cardRepositoryFactory', function($http, $q, cardRepositoryFactory) {
      var self = this;
      var API_BASE = '/api/cards';
      self.getCardAnalysis = function(cardId) {
        return $http.get(API_BASE + '/' + cardId + '/analytics')
          .then(function(response) {
            return response.data;
          })
          .catch(function() {
            return {
              cardId: cardId,
              monthlySpend: [
                {month: 'Jan', amount: 1200},
                {month: 'Feb', amount: 1500},
                {month: 'Mar', amount: 1100},
                {month: 'Apr', amount: 1800},
                {month: 'May', amount: 1600},
                {month: 'Jun', amount: 2000}
              ],
              categoryBreakdown: [
                {category: 'Food & Dining', amount: 450},
                {category: 'Shopping', amount: 600},
                {category: 'Fuel', amount: 200},
                {category: 'Entertainment', amount: 300},
                {category: 'Utilities', amount: 250}
              ],
              utilizationRate: 25,
              averageMonthlySpend: 1533
            };
          });
      };
      self.compareCards = function(cardIds) {
        return $q.all(cardIds.map(function(id) {
          return cardRepositoryFactory.getCardById(id);
        })).then(function(cards) {
          return {
            cards: cards,
            metrics: [
              {metricName: 'Credit Limit', values: cards.map(function(c) { return c.creditLimit; })},
              {metricName: 'Outstanding', values: cards.map(function(c) { return c.outstanding; })},
              {metricName: 'Monthly Spend', values: cards.map(function(c) { return c.currentMonthSpend; })}
            ]
          };
        });
      };
    }]);
})();