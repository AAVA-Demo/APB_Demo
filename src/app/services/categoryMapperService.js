(function(){
'use strict';
angular.module('creditCardApp').service('categoryMapperService',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.mapCategory=function(category){
if(CATEGORIES.includes(category)){
return category;
}
return'Miscellaneous';
};
this.getAllCategories=function(){
return CATEGORIES;
};
}]);
})();