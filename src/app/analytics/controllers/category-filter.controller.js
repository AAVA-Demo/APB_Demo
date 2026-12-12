(function(){
'use strict';
angular.module('creditCard.analytics').controller('CategoryFilterController',CategoryFilterController);
CategoryFilterController.$inject=['AnalyticsService','$scope'];
function CategoryFilterController(AnalyticsService,$scope){
var vm=this;
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.selectedCategories=[];
vm.toggleCategory=function(category){
var idx=vm.selectedCategories.indexOf(category);
if(idx>-1){
vm.selectedCategories.splice(idx,1);
}else{
vm.selectedCategories.push(category);
}
$scope.$emit('categoryFilterChanged',vm.selectedCategories);
};
vm.isSelected=function(category){
return vm.selectedCategories.indexOf(category)!==-1;
};
}
})();