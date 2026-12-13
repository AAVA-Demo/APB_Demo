(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('categorizationService', ['CATEGORY_CONSTANTS', 'CATEGORY_PATTERNS', function(CATEGORY_CONSTANTS, CATEGORY_PATTERNS) {
      var service = this;
      service.categorize = function(transaction) {
        var merchantLower = transaction.merchantName.toLowerCase();
        var descriptionLower = transaction.description.toLowerCase();
        for (var category in CATEGORY_PATTERNS) {
          var patterns = CATEGORY_PATTERNS[category];
          for (var i = 0; i < patterns.length; i++) {
            if (merchantLower.indexOf(patterns[i]) !== -1 || descriptionLower.indexOf(patterns[i]) !== -1) {
              return category;
            }
          }
        }
        return CATEGORY_CONSTANTS.MISCELLANEOUS;
      };
    }]);
})();