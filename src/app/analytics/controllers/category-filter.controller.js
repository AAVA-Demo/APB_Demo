(function(){
'use strict';
angular.module('analyticsModule').controller('CategoryFilterController',['AnalyticsService','$scope',function(AnalyticsService,$scope){
var vm=this;
vm.categories=AnalyticsService.SPENDING_CATEGORIES;
vm.selectedCategory=null;
vm.selectCategory=selectCategory;
function selectCategory(category){
vm.selectedCategory=category;
if($scope.onCategorySelect){
$scope.onCategorySelect({category:category});
}
}
}]);
})();