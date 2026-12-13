(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var validCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.isValidCategory=function(category){
return validCategories.indexOf(category)!==-1;
};
this.getValidCategories=function(){
return validCategories.slice();
};
}]);
})();