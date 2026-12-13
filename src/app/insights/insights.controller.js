(function(){
'use strict';
angular.module('creditCardApp').controller('InsightsController',['$scope','$filter','SpendingAnalyticsService',function($scope,$filter,SpendingAnalyticsService){
var vm=this;
vm.insights={};
vm.filteredCategories=[];
vm.selectedCategory=null;
vm.isLoading=true;
vm.error=null;
vm.$onInit=function(){
loadInsights();
};
function loadInsights(){
vm.isLoading=true;
SpendingAnalyticsService.getSpendingInsights().then(function(data){
vm.insights=data;
vm.filteredCategories=data.categories;
vm.isLoading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load insights. Please try again.';
vm.isLoading=false;
});
}
vm.applyFilter=function(category){
vm.selectedCategory=category;
if(!category||category==='All'){
vm.filteredCategories=vm.insights.categories;
}else{
vm.filteredCategories=vm.insights.categories.filter(function(c){return c.category===category;});
}
};
}]);
})();