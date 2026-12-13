(function(){
'use strict';
angular.module('creditCardApp').factory('CategoryFactory',CategoryFactory);
function CategoryFactory(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryColors={'Food & Dining':'#FF6384','Fuel':'#36A2EB','Shopping':'#FFCE56','Travel':'#4BC0C0','Entertainment':'#9966FF','Utilities':'#FF9F40','Healthcare':'#FF6384','Education':'#C9CBCF','Miscellaneous':'#8B8B8B'};
return{getCategories:function(){return categories;},getCategoryColor:function(category){return categoryColors[category]||'#8B8B8B';},getCategoryMappings:function(){return categories.reduce(function(map,cat){map[cat]=cat;return map;},{});}};
}
})();