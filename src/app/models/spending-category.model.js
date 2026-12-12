(function() {
  'use strict';
  angular.module('creditCardApp').factory('SpendingCategoryModel', [function() {
    function SpendingCategoryModel(data) {
      this.categoryName = data.categoryName || '';
      this.amount = data.amount || 0;
      this.percentage = data.percentage || 0;
      this.transactionCount = data.transactionCount || 0;
      this.color = data.color || '#000000';
    }
    return SpendingCategoryModel;
  }]);
})();