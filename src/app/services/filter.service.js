(function() {
  'use strict';
  angular.module('creditCardApp').service('FilterService', ['$filter', function($filter) {
    const self = this;
    self.filterState = {
      searchText: '',
      cardIds: [],
      categories: [],
      dateRange: { startDate: null, endDate: null },
      amountRange: { min: null, max: null },
      status: ''
    };
    self.applyFilters = function(transactions) {
      let filtered = transactions;
      if (self.filterState.searchText) {
        const searchLower = self.filterState.searchText.toLowerCase();
        filtered = filtered.filter(t => 
          (t.merchant && t.merchant.toLowerCase().includes(searchLower)) ||
          (t.description && t.description.toLowerCase().includes(searchLower))
        );
      }
      if (self.filterState.cardIds.length > 0) {
        filtered = filtered.filter(t => self.filterState.cardIds.includes(t.cardId));
      }
      if (self.filterState.categories.length > 0) {
        filtered = filtered.filter(t => self.filterState.categories.includes(t.category));
      }
      if (self.filterState.dateRange.startDate) {
        filtered = filtered.filter(t => new Date(t.date) >= new Date(self.filterState.dateRange.startDate));
      }
      if (self.filterState.dateRange.endDate) {
        filtered = filtered.filter(t => new Date(t.date) <= new Date(self.filterState.dateRange.endDate));
      }
      if (self.filterState.amountRange.min !== null) {
        filtered = filtered.filter(t => t.amount >= self.filterState.amountRange.min);
      }
      if (self.filterState.amountRange.max !== null) {
        filtered = filtered.filter(t => t.amount <= self.filterState.amountRange.max);
      }
      if (self.filterState.status) {
        filtered = filtered.filter(t => t.status === self.filterState.status);
      }
      return filtered;
    };
    self.resetFilters = function() {
      self.filterState = {
        searchText: '',
        cardIds: [],
        categories: [],
        dateRange: { startDate: null, endDate: null },
        amountRange: { min: null, max: null },
        status: ''
      };
    };
  }]);
})();