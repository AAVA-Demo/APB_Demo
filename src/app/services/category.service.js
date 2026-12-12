(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategories=function(){
return CATEGORIES;
};
this.isValidCategory=function(category){
return CATEGORIES.indexOf(category)!==-1;
};
}]);
})();