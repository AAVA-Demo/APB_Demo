(function() {
'use strict';
angular.module('creditCardApp')
.service('CategorizationService', [function() {
var self = this;
self.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
self.validateCategory = function(category) {
return self.categories.indexOf(category) !== -1 ? category : 'Miscellaneous';
};
}]);
})();