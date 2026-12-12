(function() {
  'use strict';
  angular.module('creditCardApp').service('CardFilterService', ['$filter', CardFilterService]);
  function CardFilterService($filter) {
    var self = this;
    self.filterCards = function(cards, filterCriteria) {
      var filtered = cards;
      if (filterCriteria.searchText) {
        filtered = $filter('filter')(filtered, { cardNumber: filterCriteria.searchText });
      }
      if (filterCriteria.cardType) {
        filtered = $filter('filter')(filtered, { cardType: filterCriteria.cardType });
      }
      if (filterCriteria.sortBy) {
        filtered = $filter('orderBy')(filtered, filterCriteria.sortBy);
      }
      return filtered;
    };
  }
})();