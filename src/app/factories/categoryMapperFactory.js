(function(){
'use strict';
angular.module('creditCardApp').factory('categoryMapperFactory',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
mapCategory:function(category){
if(categories.indexOf(category)!==-1){
return category;
}
return 'Miscellaneous';
},
getCategories:function(){
return categories;
}
};
}]);
})();