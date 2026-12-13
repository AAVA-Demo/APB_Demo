(function(){
'use strict';
angular.module('spendingAnalytics').filter('dateRangeFilter',[function(){
return function(transactions,startDate,endDate){
if(!startDate||!endDate)return transactions;
var start=new Date(startDate);
var end=new Date(endDate);
return transactions.filter(function(txn){
var txnDate=new Date(txn.transactionDate);
return txnDate>=start&&txnDate<=end;
});
};
}]);
})();