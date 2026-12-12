angular.module('dashboardModule').factory('DataAggregatorFactory', [function() {
  return {
    sum: function(array, property) {
      return array.reduce(function(total, item) {
        return total + (item[property] || 0);
      }, 0);
    },
    average: function(array, property) {
      if (!array || array.length === 0) return 0;
      var sum = this.sum(array, property);
      return sum / array.length;
    },
    groupBy: function(array, property) {
      return array.reduce(function(groups, item) {
        var key = item[property];
        if (!groups[key]) {
          groups[key] = [];
        }
        groups[key].push(item);
        return groups;
      }, {});
    }
  };
}]);