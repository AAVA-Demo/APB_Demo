(function() {
  'use strict';
  angular.module('creditCardApp').factory('KPI', [function() {
    class KPI {
      constructor(label, value, unit, trend, icon) {
        this.label = label;
        this.value = value;
        this.unit = unit;
        this.trend = trend || 'neutral';
        this.icon = icon || 'glyphicon-stats';
      }
    }
    return KPI;
  }]);
})();