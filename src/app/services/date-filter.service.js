(function() {
  'use strict';
  angular.module('creditCardApp').service('DateFilterService', [function() {
    this.getCurrentMonth = function() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      return year + '-' + month;
    };
    this.formatMonth = function(monthStr) {
      if (!monthStr) return '';
      const parts = monthStr.split('-');
      if (parts.length !== 2) return monthStr;
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthIndex = parseInt(parts[1], 10) - 1;
      return months[monthIndex] + ' ' + parts[0];
    };
    this.getPreviousMonths = function(count) {
      const months = [];
      const now = new Date();
      for (let i = 0; i < count; i++) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        months.push(year + '-' + month);
      }
      return months;
    };
  }]);
})();