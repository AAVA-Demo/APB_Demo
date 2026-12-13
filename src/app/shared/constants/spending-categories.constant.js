(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('SpendingCategoriesConstant', {
      categories: [
        { name: 'Food & Dining', mccCodes: ['5812', '5814'] },
        { name: 'Fuel', mccCodes: ['5541', '5542'] },
        { name: 'Shopping', mccCodes: ['5311', '5651'] },
        { name: 'Travel', mccCodes: ['4511', '3000-3299'] },
        { name: 'Entertainment', mccCodes: ['7832', '7841'] },
        { name: 'Utilities', mccCodes: ['4900'] },
        { name: 'Healthcare', mccCodes: ['8011', '8021'] },
        { name: 'Education', mccCodes: ['8211', '8220'] },
        { name: 'Miscellaneous', mccCodes: [] }
      ],
      getCategoryByMCC: function(mcc) {
        for (var i = 0; i < this.categories.length - 1; i++) {
          if (this.categories[i].mccCodes.indexOf(mcc) !== -1) {
            return this.categories[i].name;
          }
        }
        return 'Miscellaneous';
      }
    });
})();