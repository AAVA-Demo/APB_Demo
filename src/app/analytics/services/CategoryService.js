(function(){
'use strict';
angular.module('app.analytics')
.service('CategoryService',[function(){
var vm=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.getCategories=function(){
return categories;
};
vm.getCategoryColor=function(category){
var colorMap={'Food & Dining':'#FF6384','Fuel':'#36A2EB','Shopping':'#FFCE56','Travel':'#4BC0C0','Entertainment':'#9966FF','Utilities':'#FF9F40','Healthcare':'#FF6384','Education':'#C9CBCF','Miscellaneous':'#4BC0C0'};
return colorMap[category]||'#CCCCCC';
};
}]);
})();