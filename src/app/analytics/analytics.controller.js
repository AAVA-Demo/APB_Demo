(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['AnalyticsService','TransactionDataFactory','DashboardKpiService','$scope',function(AnalyticsService,TransactionDataFactory,DashboardKpiService,$scope){
const vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.selectedView='category';
vm.selectedCategory=null;
vm.init=function(){
TransactionDataFactory.fetchCategorizedTransactions().then(transactions=>{
vm.analytics=AnalyticsService.aggregateSpendingData(transactions);
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Failed to load analytics data';
vm.loading=false;
$scope.$apply();
});
};
vm.filterByCategory=function(category){
if(vm.selectedCategory===category){vm.selectedCategory=null;}else{vm.selectedCategory=category;}
};
vm.changeView=function(view){
vm.selectedView=view;
};
vm.init();
}]);
})();