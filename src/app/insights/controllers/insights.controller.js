(function(){
'use strict';
angular.module('spendingInsightsModule').controller('InsightsController',InsightsController);
InsightsController.$inject=['AnalyticsService','$scope','$filter'];
function InsightsController(AnalyticsService,$scope,$filter){
var vm=this;
vm.transactions=[];
vm.categorySpend=[];
vm.filteredTransactions=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
vm.loadInsights=function(){
vm.loading=true;
AnalyticsService.getTransactions().then(function(transactions){
vm.transactions=transactions;
vm.filteredTransactions=transactions;
return AnalyticsService.getCategorySpend();
}).then(function(categoryData){
vm.categorySpend=categoryData;
vm.loading=false;
},function(error){
vm.error='Failed to load insights.';
vm.loading=false;
});
};
vm.onCategoryClick=function(category){
vm.selectedCategory=category;
AnalyticsService.getTransactionsByCategory(category).then(function(data){
vm.filteredTransactions=data;
});
};
vm.loadInsights();
}
})();