(function(){
'use strict';
angular.module('analytics.module').controller('categorySpendingController',['analyticsService','$scope',function(analyticsService,$scope){
const vm=this;
vm.categoryData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.loadCategorySpending=function(){
vm.loading=true;
analyticsService.getCategorySpending('user123','2024-12').then(function(data){
vm.categoryData=data;
vm.loading=false;
$scope.$broadcast('categoryDataUpdated',data);
},function(error){
vm.error='Failed to load category spending data';
vm.loading=false;
});
};
vm.onCategoryClick=function(category){
vm.selectedCategory=category;
};
vm.loadCategorySpending();
}]);
})();