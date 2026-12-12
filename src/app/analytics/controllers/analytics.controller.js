(function(){
'use strict';
angular.module('transactionAnalytics').controller('AnalyticsController',['$scope','$filter','AnalyticsEngineService',function($scope,$filter,AnalyticsEngineService){
var vm=this;
vm.categoryData=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.selectedCategories=[];
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.init=function(){
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsEngineService.getSpendingInsights().then(function(data){
vm.categoryData=data.categoryData;
vm.monthlyTrends=data.monthlyTrends;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data.';
vm.loading=false;
});
};
vm.toggleCategory=function(category){
var idx=vm.selectedCategories.indexOf(category);
if(idx>-1){
vm.selectedCategories.splice(idx,1);
}else{
vm.selectedCategories.push(category);
}
vm.applyFilter();
};
vm.applyFilter=function(){
if(vm.selectedCategories.length===0){
vm.loadAnalytics();
}else{
AnalyticsEngineService.getFilteredInsights(vm.selectedCategories).then(function(data){
vm.categoryData=data.categoryData;
vm.monthlyTrends=data.monthlyTrends;
},function(error){
vm.error='Failed to apply filter.';
});
}
};
vm.isCategorySelected=function(category){
return vm.selectedCategories.indexOf(category)>-1;
};
vm.init();
}]);
})();