(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('CardAggregatorFactory', [function() {
      return {
        normalizeCards: function(rawCards) {
          if (!rawCards || !rawCards.length) return [];
          return rawCards.map(function(card) {
            return {
              cardId: card.cardId || card.id,
              userId: card.userId || card.user_id,
              cardNumber: card.cardNumber || card.card_number || '**** **** **** ****',
              cardType: card.cardType || card.card_type || 'Unknown',
              issuer: card.issuer || 'Unknown',
              creditLimit: parseFloat(card.creditLimit || card.credit_limit || 0),
              availableCredit: parseFloat(card.availableCredit || card.available_credit || 0),
              outstandingAmount: parseFloat(card.outstandingAmount || card.outstanding_amount || 0),
              monthlySpend: parseFloat(card.monthlySpend || card.monthly_spend || 0),
              lastRefreshed: card.lastRefreshed || card.last_refreshed || new Date()
            };
          });
        }
      };
    }]);
})();