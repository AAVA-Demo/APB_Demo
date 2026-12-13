(function() {
  'use strict';
  angular.module('cardManagementModule').factory('CreditCardFactory', ['$http', '$q', function($http, $q) {
    let cardCache = null;
    return {
      fetchCards: (userId) => {
        if (cardCache) return $q.resolve(cardCache);
        return $http.get('/api/cards', { params: { userId } })
          .then(res => {
            cardCache = res.data.slice(0, 50);
            return cardCache;
          })
          .catch(err => $q.reject(err));
      },
      clearCache: () => { cardCache = null; }
    };
  }]);
})();