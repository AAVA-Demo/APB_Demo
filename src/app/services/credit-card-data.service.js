angular.module('creditCardApp').service('CreditCardDataService', ['$http', '$q', '$rootScope', function($http, $q, $rootScope) {
  const API_BASE = 'https://api.mockdata.io/creditcards';
  let cache = { data: null, timestamp: null };
  const CACHE_DURATION = 5 * 60 * 1000;

  this.getAllCards = () => {
    const now = Date.now();
    if (cache.data && cache.timestamp && (now - cache.timestamp < CACHE_DURATION)) {
      return $q.resolve(cache.data);
    }
    return $http({
      method: 'GET',
      url: `${API_BASE}/summary`,
      headers: { 'Authorization': `Bearer ${$rootScope.authToken}` }
    }).then(response => {
      const mockData = [
        { cardId: 'C001', monthlySpend: 15000, creditLimit: 100000, availableCredit: 85000, outstandingAmount: 15000 },
        { cardId: 'C002', monthlySpend: 8500, creditLimit: 50000, availableCredit: 41500, outstandingAmount: 8500 },
        { cardId: 'C003', monthlySpend: 12000, creditLimit: 75000, availableCredit: 63000, outstandingAmount: 12000 }
      ];
      cache.data = mockData;
      cache.timestamp = now;
      return mockData;
    }).catch(err => {
      toastr.error('Failed to fetch credit card data');
      return $q.reject(err);
    });
  };
}]);