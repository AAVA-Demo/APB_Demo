(function() {
  'use strict';
  angular.module('dashboardModule').factory('CreditCardFactory', ['$http', '$q', function($http, $q) {
    let cardCache = null;
    return {
      fetchAllCards: (userId) => {
        if (cardCache) return $q.resolve(cardCache);
        return $http.get('/api/cards/summary', { params: { userId } })
          .then(res => {
            cardCache = res.data;
            return cardCache;
          })
          .catch(err => $q.reject(err));
      },
      clearCache: () => { cardCache = null; }
    };
  }]);
})();