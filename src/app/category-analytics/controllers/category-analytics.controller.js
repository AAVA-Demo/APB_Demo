(function(){
'use strict';
angular.module('categoryAnalyticsModule').controller('CategoryAnalyticsController',['$scope','CategoryAnalyticsService','CategorizationService','$filter','$timeout',function($scope,CategoryAnalyticsService,CategorizationService,$filter,$timeout){
var vm=this;
vm.categoryData=[];
vm.allCategories=CategorizationService.getValidCategories();
vm.filters={startDate:getDateString(-365),endDate:getDateString(0),selectedCategories:[],sortBy:'amount'};
vm.loading=true;
vm.error=null;
vm.chartData=null;
vm.selectedCategory=null;
vm.drillDownData=null;
var debounceTimer=null;
function getDateString(daysOffset){
var d=new Date();
d.setDate(d.getDate()+daysOffset);
return d.toISOString().substring(0,10);
}
function loadCategoryData(){
vm.loading=true;
CategoryAnalyticsService.getCategorySpending(vm.filters).then(function(data){
vm.categoryData=data;
prepareChartData(data);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load category data';
vm.loading=false;
console.error('Category analytics error:',error);
});
}
function prepareChartData(data){
var labels=data.map(function(c){return c.category;});
var amounts=data.map(function(c){return c.totalAmount;});
var colors=['#667eea','#764ba2','#f093fb','#4facfe','#43e97b','#fbc2eb','#a6c1ee','#ffeaa7','#fd79a8'];
vm.chartData={
labels:labels,
datasets:[{label:'Spending by Category',data:amounts,backgroundColor:colors.slice(0,labels.length)}]
};
}
vm.updateFilters=function(){
if(debounceTimer){$timeout.cancel(debounceTimer);}
debounceTimer=$timeout(function(){
loadCategoryData();
},300);
};
vm.toggleCategory=function(category){
var idx=vm.filters.selectedCategories.indexOf(category);
if(idx>-1){
vm.filters.selectedCategories.splice(idx,1);
}else{
vm.filters.selectedCategories.push(category);
}
loadCategoryData();
};
vm.isCategorySelected=function(category){
return vm.filters.selectedCategories.indexOf(category)>-1;
};
vm.drillDown=function(category){
vm.selectedCategory=category;
var catData=vm.categoryData.find(function(c){return c.category===category;});
if(catData){
vm.drillDownData=catData;
}else{
vm.drillDownData=null;
}
};
vm.closeDrillDown=function(){
vm.selectedCategory=null;
vm.drillDownData=null;
};
loadCategoryData();
}]);
})();