(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['AnalyticsService','$scope','$filter'];
function AnalyticsController(AnalyticsService,$scope,$filter){
var vm=this;
vm.categorySummary=[];
vm.transactions=[];
vm.filteredTransactions=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsService.getCategorySummary().then(function(data){
vm.categorySummary=data;
return AnalyticsService.getTransactions();
}).then(function(transactions){
vm.transactions=transactions;
vm.filteredTransactions=transactions;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data.';
vm.loading=false;
});
};
vm.onCategorySelect=function(category){
vm.selectedCategory=category;
AnalyticsService.getTransactionsByCategory(category).then(function(data){
vm.filteredTransactions=data;
});
};
vm.filterByCategory=function(category){
if(category){
vm.filteredTransactions=$filter('filter')(vm.transactions,{category:category});
}else{
vm.filteredTransactions=vm.transactions;
}
};
vm.loadAnalytics();
}
})();