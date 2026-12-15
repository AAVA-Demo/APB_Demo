(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('CategoryFilterService', [function() {
      var self = this;
      self.activeFilters = {
        dateRange: null,
        cardId: null,
        categoryId: null
      };
      self.setDateRange = function(startDate, endDate) {
        self.activeFilters.dateRange = { startDate: startDate, endDate: endDate };
      };
      self.setCardFilter = function(cardId) {
        self.activeFilters.cardId = cardId;
      };
      self.setCategoryFilter = function(categoryId) {
        self.activeFilters.categoryId = categoryId;
      };
      self.getActiveFilters = function() {
        return self.activeFilters;
      };
      self.clearFilters = function() {
        self.activeFilters = { dateRange: null, cardId: null, categoryId: null };
      };
    }]);
})();