(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['TransactionService','AnalyticsEngine','$scope',function(TransactionService,AnalyticsEngine,$scope){
var vm=this;
vm.spendingAnalytics=null;
vm.loading=true;
vm.error=null;
var userId='user123';
var period='12months';
function init(){
TransactionService.getTransactions(userId,period).then(function(transactions){
vm.spendingAnalytics=AnalyticsEngine.aggregateSpendingData(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics. Please try again.';
vm.loading=false;
});
}
init();
}]);
})();