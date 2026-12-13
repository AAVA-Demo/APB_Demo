(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataFactory', ['$http', '$q', function($http, $q) {
      const mockCardData = [
        { cardId: 'C001', cardNumber: '4532123456789012', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, expiryDate: '12/25', status: 'Active' },
        { cardId: 'C002', cardNumber: '5425233430109903', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 75000, currentBalance: 25000, availableCredit: 50000, outstandingAmount: 25000, monthlySpend: 12000, expiryDate: '06/26', status: 'Active' },
        { cardId: 'C003', cardNumber: '378282246310005', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 100000, currentBalance: 40000, availableCredit: 60000, outstandingAmount: 40000, monthlySpend: 18000, expiryDate: '09/27', status: 'Active' },
        { cardId: 'C004', cardNumber: '6011111111111117', cardHolderName: 'John Doe', cardType: 'Discover', creditLimit: 30000, currentBalance: 5000, availableCredit: 25000, outstandingAmount: 5000, monthlySpend: 3200, expiryDate: '03/24', status: 'Inactive' }
      ];
      return {
        fetchCardData: function() {
          const deferred = $q.defer();
          setTimeout(() => {
            deferred.resolve(mockCardData);
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();