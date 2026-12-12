(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
this.getCategories=function(){
return categories;
};
this.getCategoryColor=function(category){
var idx=categories.indexOf(category);
return idx!==-1?colors[idx]:'#CCCCCC';
};
this.getCategoryColors=function(){
return colors;
};
}]);
})();