(function(){
'use strict';
angular.module('categoryAnalyticsModule').controller('CategoryAnalyticsController',['$scope','CategoryAnalyticsService',function($scope,CategoryAnalyticsService){
var vm=this;
vm.categoryData=null;
vm.isLoading=true;
vm.errorMessage='';
vm.selectedCategory=null;
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)).toISOString().split('T')[0],endDate:new Date().toISOString().split('T')[0]};
vm.loadCategoryData=function(){
vm.isLoading=true;
CategoryAnalyticsService.loadCategoryData(vm.dateRange).then(function(data){
vm.categoryData=data;
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load category analytics. Please try again.';
vm.isLoading=false;
});
};
vm.selectCategory=function(category){
vm.selectedCategory=category;
};
vm.clearSelection=function(){
vm.selectedCategory=null;
};
vm.init=function(){
vm.loadCategoryData();
};
vm.init();
}]);
})();