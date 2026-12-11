(function() {
  'use strict';
  angular.module('cardManagement.module')
    .factory('CardDataFactory', [function() {
      return {
        createCardModel: function(data) {
          return {
            cardId: data.cardId,
            userId: data.userId,
            cardNumber: data.cardNumber,
            cardType: data.cardType,
            cardLabel: data.cardLabel,
            issuer: data.issuer,
            creditLimit: data.creditLimit,
            availableCredit: data.availableCredit,
            outstandingAmount: data.outstandingBalance,
            monthlySpend: data.currentMonthSpend,
            expiryDate: data.expiryDate,
            isActive: data.isActive,
            lastUpdated: new Date()
          };
        },
        formatCardNumber: function(cardNumber) {
          return cardNumber;
        }
      };
    }]);
})();