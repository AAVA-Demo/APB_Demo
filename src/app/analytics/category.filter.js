(function(){
'use strict';
angular.module('analyticsModule').filter('categoryFilter',categoryFilter);
function categoryFilter(){
return function(items,selectedCategory){
if(!selectedCategory)return items;
return items.filter(function(item){
return item.category===selectedCategory;
});
};
}
})();