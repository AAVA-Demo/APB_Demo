(function() {
  'use strict';
  angular.module('creditCardApp').service('CategoryFilterService', [function() {
    var self = this;
    self.selectedCategory = null;
    self.setCategory = function(category) {
      self.selectedCategory = category;
    };
    self.getCategory = function() {
      return self.selectedCategory;
    };
    self.clearFilter = function() {
      self.selectedCategory = null;
    };
  }]);
})();