(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CategoryService', ['$q', function($q) {
      var categories = [
        {name: 'Food & Dining', icon: 'glyphicon-cutlery', color: '#e74c3c'},
        {name: 'Fuel', icon: 'glyphicon-oil', color: '#f39c12'},
        {name: 'Shopping', icon: 'glyphicon-shopping-cart', color: '#9b59b6'},
        {name: 'Travel', icon: 'glyphicon-plane', color: '#3498db'},
        {name: 'Entertainment', icon: 'glyphicon-film', color: '#1abc9c'},
        {name: 'Utilities', icon: 'glyphicon-flash', color: '#34495e'},
        {name: 'Healthcare', icon: 'glyphicon-heart', color: '#e67e22'},
        {name: 'Education', icon: 'glyphicon-education', color: '#2ecc71'},
        {name: 'Miscellaneous', icon: 'glyphicon-tags', color: '#95a5a6'}
      ];
      return {
        getCategories: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(categories));
          }, 100);
          return deferred.promise;
        },
        enrichWithMetadata: function(insights) {
          return insights.map(function(insight) {
            var cat = categories.find(function(c) { return c.name === insight.category; });
            if (cat) {
              insight.icon = cat.icon;
              insight.color = cat.color;
            }
            return insight;
          });
        }
      };
    }]);
})();