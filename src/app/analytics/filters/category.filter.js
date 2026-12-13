(function(){
'use strict';
angular.module('spendingAnalytics').filter('categoryFilter',[function(){
return function(categorySpending,selectedCategories){
if(!selectedCategories||selectedCategories.length===0)return categorySpending;
return categorySpending.filter(function(cat){
return selectedCategories.indexOf(cat.category)>-1;
});
};
}]);
})();