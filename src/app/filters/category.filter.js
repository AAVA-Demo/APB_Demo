(function(){
'use strict';
angular.module('creditCardApp').filter('categoryFilter',[function(){var categoryMap={'FD':'Food & Dining','FL':'Fuel','SH':'Shopping','TR':'Travel','EN':'Entertainment','UT':'Utilities','HC':'Healthcare','ED':'Education','MS':'Miscellaneous'};return function(input){return categoryMap[input]||input;};}]);
})();