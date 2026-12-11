angular.module('creditCardApp').service('CardRepositoryService', ['$http', '$q', '$rootScope', function($http, $q, $rootScope) {
  const API_BASE = 'https://api.mockdata.io/creditcards';
  let cardListCache = null;

  this.getAllCards = () => {
    if (cardListCache) return $q.resolve(cardListCache);
    return $http({
      method: 'GET',
      url: `${API_BASE}/all`,
      headers: { 'Authorization': `Bearer ${$rootScope.authToken}` }
    }).then(response => {
      const mockCards = [
        { cardId: 'C001', cardNumber: '1234', cardType: 'Visa', issuer: 'HDFC Bank', creditLimit: 100000, availableCredit: 85000, outstandingAmount: 15000, monthlySpend: 15000, status: 'Active' },
        { cardId: 'C002', cardNumber: '5678', cardType: 'MasterCard', issuer: 'ICICI Bank', creditLimit: 50000, availableCredit: 41500, outstandingAmount: 8500, monthlySpend: 8500, status: 'Active' },
        { cardId: 'C003', cardNumber: '9012', cardType: 'Visa', issuer: 'SBI Card', creditLimit: 75000, availableCredit: 63000, outstandingAmount: 12000, monthlySpend: 12000, status: 'Active' },
        { cardId: 'C004', cardNumber: '3456', cardType: 'Amex', issuer: 'American Express', creditLimit: 200000, availableCredit: 180000, outstandingAmount: 20000, monthlySpend: 20000, status: 'Active' }
      ];
      cardListCache = mockCards;
      return mockCards;
    }).catch(err => {
      toastr.error('Failed to load card list');
      return $q.reject(err);
    });
  };

  this.getCardDetails = (cardId) => {
    return $http({
      method: 'GET',
      url: `${API_BASE}/${cardId}`,
      headers: { 'Authorization': `Bearer ${$rootScope.authToken}` }
    }).then(response => {
      if (cardListCache) {
        const card = cardListCache.find(c => c.cardId === cardId);
        if (card) return card;
      }
      return response.data;
    }).catch(err => {
      toastr.error('Failed to fetch card details');
      return $q.reject(err);
    });
  };
}]);