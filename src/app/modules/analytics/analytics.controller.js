(function(){
'use strict';
class AnalyticsController{
constructor($scope,$filter,AnalyticsDataService){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.categoryFilter='';
vm.filteredTransactions=[];
AnalyticsDataService.getAnalyticsData().then(function(analytics){
vm.analytics=analytics;
vm.filteredTransactions=analytics.transactions;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
});
vm.applyFilter=function(){
if(!vm.categoryFilter){
vm.filteredTransactions=vm.analytics.transactions;
}else{
vm.filteredTransactions=$filter('filter')(vm.analytics.transactions,{category:vm.categoryFilter});
}
};
}
}
AnalyticsController.$inject=['$scope','$filter','AnalyticsDataService'];
angular.module('creditCard.analytics').controller('AnalyticsController',AnalyticsController);
})();