(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
var self=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryColors={'Food & Dining':'#FF6384','Fuel':'#36A2EB','Shopping':'#FFCE56','Travel':'#4BC0C0','Entertainment':'#9966FF','Utilities':'#FF9F40','Healthcare':'#FF6384','Education':'#C9CBCF','Miscellaneous':'#4BC0C0'};
self.getCategories=function(){
return categories;
};
self.getCategoryColor=function(category){
return categoryColors[category]||'#CCCCCC';
};
}]);
CategoryService.$inject=[];
})();