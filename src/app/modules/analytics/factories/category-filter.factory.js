(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('CategoryFilterFactory', [function() {
      return {
        filterByCategory: function(data, selectedCategories) {
          if (!selectedCategories || selectedCategories.length === 0) return data;
          return data.filter(function(item) {
            return selectedCategories.indexOf(item.category) !== -1;
          });
        },
        filterByDateRange: function(data, startDate, endDate) {
          if (!startDate || !endDate) return data;
          return data.filter(function(item) {
            var itemDate = new Date(item.month);
            return itemDate >= startDate && itemDate <= endDate;
          });
        }
      };
    }]);
})();