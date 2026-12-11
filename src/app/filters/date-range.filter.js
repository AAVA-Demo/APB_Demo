(function(){
'use strict';
angular.module('spendingAnalytics').filter('dateRangeFilter',[function(){
return function(transactions,startDate,endDate){
if(!transactions||!Array.isArray(transactions)){
return[];
}
if(!startDate&&!endDate){
return transactions;
}
var start=startDate?new Date(startDate):null;
var end=endDate?new Date(endDate):null;
return transactions.filter(function(txn){
var txnDate=new Date(txn.transactionDate);
if(start&&txnDate<start){
return false;
}
if(end&&txnDate>end){
return false;
}
return true;
});
};
}]);
})();