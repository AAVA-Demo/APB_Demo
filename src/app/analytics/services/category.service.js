(function(){
'use strict';
angular.module('analytics.module').service('CategoryService',[function(){
var self=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.getCategories=function(){
return categories;
};
self.validateCategory=function(category){
return categories.indexOf(category)!==-1;
};
}]);
})();