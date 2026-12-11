(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['transactionDataFactory','transactionCategorizationService','trendAnalysisService',function(transactionDataFactory,transactionCategorizationService,trendAnalysisService){
const vm=this;
vm.transactions=[];
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
vm.loading=true;
vm.error=null;
transactionDataFactory.fetchTransactions().then(function(data){
vm.transactions=data;
vm.categoryData=transactionCategorizationService.categorizeTransactions(data);
vm.trendData=trendAnalysisService.calculateMonthlyTrends(data);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.init();
}]);
})();