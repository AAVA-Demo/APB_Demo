(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('categoryFilter',categoryFilter);
function categoryFilter(){
return{
restrict:'E',
scope:{categories:'=',selectedCategory:'=',onSelect:'&'},
templateUrl:'src/app/modules/analytics/views/category-filter.html',
link:function(scope,element,attrs){
scope.selectCategory=function(category){
scope.selectedCategory=category;
scope.onSelect({category:category});
};
}
};
}
})();