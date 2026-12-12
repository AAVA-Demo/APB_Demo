(function(){
'use strict';
angular.module('creditCard.analytics').service('AnalyticsApiService',['TransactionDataService',function(TransactionDataService){
var self=this;
self.getTransactions=function(userId,dateRange){
return TransactionDataService.getTransactions(userId,null);
};
}]);
})();