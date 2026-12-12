(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('CardComparisonFactory', [function() {
      return {
        compareCards: function(selectedCards) {
          if (!selectedCards || selectedCards.length === 0) {
            return null;
          }
          var totalSpend = [];
          var utilization = [];
          var availableCredit = [];
          selectedCards.forEach(function(card) {
            totalSpend.push(card.monthlySpend || 0);
            utilization.push(card.utilizationRate || 0);
            availableCredit.push(card.availableCredit || 0);
          });
          return {
            cards: selectedCards,
            comparisonMetrics: {
              totalSpend: totalSpend,
              utilization: utilization,
              availableCredit: availableCredit
            }
          };
        }
      };
    }]);
})();