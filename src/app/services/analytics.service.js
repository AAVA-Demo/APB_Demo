(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      var cache = {};
      var CACHE_TTL = 600000;

      function getCachedOrFetch(key, generator) {
        var cached = cache[key];
        if (cached && (Date.now() - cached.time < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        var data = generator();
        cache[key] = { data: data, time: Date.now() };
        return $q.resolve(data);
      }

      self.getMonthlyTrends = function() {
        return getCachedOrFetch('monthlyTrends', function() {
          var trends = [];
          var now = new Date();
          for (var i = 11; i >= 0; i--) {
            var d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            var month = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
            trends.push({
              month: month,
              totalSpend: Math.round((Math.random() * 20000 + 10000) * 100) / 100
            });
          }
          return trends;
        });
      };

      self.getCardWiseSpend = function() {
        return getCachedOrFetch('cardWiseSpend', function() {
          return [
            { cardId: 'card001', cardName: 'Platinum Rewards', cardLast4: '1234', totalSpend: 12000 },
            { cardId: 'card002', cardName: 'Gold Cashback', cardLast4: '5678', totalSpend: 6500 },
            { cardId: 'card003', cardName: 'Travel Elite', cardLast4: '9012', totalSpend: 10000 }
          ];
        });
      };

      self.getCategoryWiseSpend = function() {
        return getCachedOrFetch('categoryWiseSpend', function() {
          var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
          return categories.map(function(cat) {
            return {
              category: cat,
              totalSpend: Math.round((Math.random() * 5000 + 500) * 100) / 100,
              transactionCount: Math.floor(Math.random() * 50 + 10)
            };
          });
        });
      };
    }]);
})();