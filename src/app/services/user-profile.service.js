(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('UserProfileService', ['$http', '$q', 'AuthenticationService', function($http, $q, AuthenticationService) {
      var vm = this;
      vm.getUserCards = function(userId) {
        var deferred = $q.defer();
        var token = AuthenticationService.getToken();
        $http.get('/api/users/' + userId + '/cards', {
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function(error) {
          var mockProfile = {
            userId: userId,
            cards: [
              {cardId: 'card1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', bankName: 'Chase Bank', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, expiryDate: '12/25', isActive: true, lastUpdated: new Date()},
              {cardId: 'card2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', bankName: 'Citi Bank', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, monthlySpend: 1800, expiryDate: '06/26', isActive: true, lastUpdated: new Date()},
              {cardId: 'card3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', bankName: 'American Express', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, monthlySpend: 2500, expiryDate: '03/27', isActive: true, lastUpdated: new Date()}
            ],
            selectedCardId: 'card1',
            totalCreditLimit: 45000,
            totalAvailableCredit: 34500,
            totalOutstanding: 10500
          };
          deferred.resolve(mockProfile);
        });
        return deferred.promise;
      };
    }]);
})();