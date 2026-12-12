(function(){
'use strict';
angular.module('creditCardApp')
.controller('InsightsController',['$scope','TransactionDataService','InsightsAnalyticsService',function($scope,TransactionDataService,InsightsAnalyticsService){
const vm=this;
vm.categoryInsights=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
vm.loadInsights=function(){
vm.loading=true;
vm.error=null;
TransactionDataService.getTransactions(12).then(function(transactions){
vm.categoryInsights=InsightsAnalyticsService.categorizeSpending(transactions);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load insights. Please try again.';
vm.loading=false;
});
};
vm.drillDown=function(category){
vm.selectedCategory=category;
};
vm.closeDrillDown=function(){
vm.selectedCategory=null;
};
vm.loadInsights();
}]);
})();