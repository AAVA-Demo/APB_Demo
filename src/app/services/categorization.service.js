(function() {
  'use strict';
  angular.module('creditCardApp').service('CategorizationService', CategorizationService);
  CategorizationService.$inject = ['CATEGORY_CONSTANTS'];
  function CategorizationService(CATEGORY_CONSTANTS) {
    var vm = this;
    vm.categorize = function(transaction) {
      if (transaction.category) {
        var found = CATEGORY_CONSTANTS.find(function(c) { return c.key === transaction.category; });
        return found ? found.key : 'MISCELLANEOUS';
      }
      return 'MISCELLANEOUS';
    };
    vm.getCategoryName = function(key) {
      var cat = CATEGORY_CONSTANTS.find(function(c) { return c.key === key; });
      return cat ? cat.name : 'Miscellaneous';
    };
  }
})();